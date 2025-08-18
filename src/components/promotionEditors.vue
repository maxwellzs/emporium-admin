<script>
import {DecimalUtils, RequestClient} from "../utils.js";
import modal from "./modal.vue";

export default {
  data() {
    return {
      display: false,
      success: undefined,
      error: undefined,
      promotionName: '',
      promotionKey: '',
      keyword: '',
      pageItems: [[]],
      currentPage: 0,
      loadOffset: 0,
      loadFinished: false,
      editorDiscount: 0
    }
  },
  components: {
    modal
  },
  methods: {
    toggle: function (key, name, success, error) {
      this.pageItems = [[]];
      this.currentPage = 0;
      this.loadOffset = 0;

      this.error = error
      this.success = success
      this.promotionName = name
      this.promotionKey = key
      this.display = true
    },
    async loadItem(index) {
      const itemPerLoad = 20;
      let itemLoaded = 0;
      try {
        while (itemLoaded < 20) {
          const response = await RequestClient.searchDetailRecords(this.keyword, this.loadOffset, itemPerLoad);
          response.records.forEach((record) => {
            this.pageItems[index].push({
              commodityName: record.commodityName,
              specName: record.specName,
              key: record.specKey,
              basePrice: DecimalUtils.decimalToString(record.basePrice),
              cost: DecimalUtils.decimalToString(record.cost),
            })
          })
          this.loadOffset += itemPerLoad;
          itemLoaded += response.records.length;
          if (!response.more) {
            this.loadFinished = true;
            break;
          }
        }
      } catch (e) {
        console.log(e)
        this.error('接口错误')
      }
    },
    startSearch() {
      if (this.keyword.length === 0) {
        this.error("关键词不可为空")
        return
      }
      this.loadOffset = 0
      this.pageItems = [[]];
      this.loadFinished = false;
      this.currentPage = 0
      this.loadItem(0)
    },
    switchPage(delta) {
      if (delta > 0) {
        if (this.loadFinished && this.currentPage === this.pageItems.length - 1) return;
        if (this.pageItems.length - 1 === this.currentPage) {
          this.pageItems.push([])
          this.loadItem(this.currentPage + 1)
        }
        this.currentPage += delta;
      } else {
        if (this.currentPage === 0) return
        this.currentPage = this.currentPage - 1;
      }
    },
    async editPromotion(index) {
      this.editorDiscount = 0
      const credential = localStorage.getItem('credential');
      if (!credential) {
        window.location.href = '/index.html';
      }
      try {
        const name = this.pageItems[this.currentPage][index].commodityName;
        await this.$refs.editor.showModal(`将商品${name}加入${this.promotionName}`)
        const discount = DecimalUtils.fromString(`${this.editorDiscount}`)
        const basePrice = DecimalUtils.fromString(this.pageItems[this.currentPage][index].basePrice)
        const cost = DecimalUtils.fromString(this.pageItems[this.currentPage][index].cost)
        if(discount.scale === 0 &&
        discount.unscale === 0) throw '折扣不可为0'
        if(DecimalUtils.compare(basePrice, discount)
            || DecimalUtils.compare(DecimalUtils.minus(basePrice, discount),cost) ) {
          throw '当前折扣设置亏本'
        }
        const request = {
          credential: credential,
          specKey: this.pageItems[this.currentPage][index].key,
          promotionKey: this.promotionKey,
          discount: discount,
          operation: RequestClient.protoRoot.ModifyOperation.OP_ADD
        }
        await RequestClient.modifyPromotionCommodities(request)
        this.pageItems[this.currentPage].splice(index, 1)
        this.success('操作成功')
      } catch (e) {
        if(e.reason === 'declined') return;

        console.error(e)
        this.error(`错误：${e}`)
      }
    }
  }
}
</script>

<template>
  <div class="container position-absolute main-content" v-if="display">
    <div class="row w-100">
      <div class="col-md-12 col-sm-12">
        <div class="close-wrapper">
          <button class="btn btn-close" @click="display=false"></button>
        </div>
        <div class="title-wrapper text-center">
          <p class="h3">为活动{{ promotionName }}添加商品规格</p>
        </div>
        <div class="input-group">
          <span class="input-group-text">搜索商品</span>
          <input class="form-control" type="text" placeholder="输入关键词" @keydown.enter="startSearch"
                 v-model="keyword"/>
          <button class="btn btn-primary" @click="startSearch">搜索</button>
        </div>
        <table class="table table-striped">
          <thead>
          <tr>
            <th>商品名称</th>
            <th>规格名称</th>
            <th>原价</th>
            <th>成本</th>
            <th>操作</th>
          </tr>
          </thead>
          <tbody>
          <tr class="entry" v-for="(entry, index) in pageItems[currentPage]">
            <td>{{ entry.commodityName }}</td>
            <td>{{ entry.specName }}</td>
            <td>{{ entry.basePrice }}</td>
            <td>{{ entry.cost }}</td>
            <td>
              <div class="btn-group">
                <button class="btn btn-primary" @click="editPromotion(index)">添加</button>
              </div>
            </td>
          </tr>
          </tbody>
        </table>
        <div class="input-group justify-content-center">
          <button class="btn btn-secondary" @click="switchPage(-1)">上一页</button>
          <span class="input-group-text">{{ currentPage + 1 }}</span>
          <button class="btn btn-secondary" @click="switchPage(1)">下一页</button>
        </div>
      </div>
    </div>
  </div>
  <modal ref="editor">
    <div class="input-group">
      <span class="input-group-text">优惠金额 </span>
      <input class="form-control" type="number" placeholder="输入金额" v-model="editorDiscount"/>
    </div>
  </modal>
</template>

<style scoped>
.main-content {
  top: 20%;
  left: 0;
  right: 0;
  margin: auto;
  background-color: white;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2), 0 6px 20px rgba(0, 0, 0, 0.19);
  border-radius: 15px;
}
</style>