<script>
import {DecimalUtils, RequestClient} from "../utils.js";
import modal from "./modal.vue";

export default {
  data() {
    return {
      display: false,
      pageIndex: 0,
      pageItems: [[]],
      promotionKey: '',
      loadOffset: 0,
      loadFinished: false,
      error: undefined,
      success: undefined,
      promotionName: ''
    }
  },
  components: {
    modal
  },
  methods: {
    toggle: function (key, name, error, success) {
      this.promotionKey = key;
      this.promotionName = name;
      this.success = success;
      this.error = error;
      this.pageItems = [[]]
      this.pageIndex = 0
      this.loadOffset = 0
      this.loadFinished = false
      this.display = true
      this.loadPageItems(0)
    },
    close: function () {
      this.display = false
    },
    switchPage: function (delta) {
      if(delta > 0) {
        if(this.loadFinished && this.pageIndex === this.pageItems.length - 1) return
        // if there might be more, load a new page
        if(this.pageIndex === this.pageItems.length - 1) {
          this.pageItems.push([])
          this.loadPageItems(this.pageIndex + 1);
        }
        this.pageIndex += delta;
      } else {
        if(this.pageIndex === 0) return
        this.pageIndex += delta;
      }
    },
    loadPageItems: async function (index) {
      const itemsPerLoad = 20;
      let itemsLoaded = 0;
      try {
        while(itemsLoaded < 20) {
          const response = await RequestClient.getPromotionSpecs(this.promotionKey, this.loadOffset, itemsPerLoad);
          response.infos.forEach(
              /**
               * @param info {PromotionSpecInfo}
               */
              info => {
                this.pageItems[index].push({
                  specName: info.specName,
                  commodityName: info.commodityName,
                  key: info.specKey,
                  discount: DecimalUtils.decimalToString(info.discount),
                  price: DecimalUtils.decimalToString(info.basePrice),
                  benefit: DecimalUtils.decimalToString(DecimalUtils.minus(info.basePrice, info.discount))
                })
          })
          console.log(response);
          this.loadOffset += itemsPerLoad
          itemsLoaded += response.infos.length
          if(!response.more) {
            this.loadFinished = true;
            break;
          }
        }
      } catch (e) {
        console.error(e)
        this.error('接口错误')
      }
    },
    async removeItem(index) {
      const credential = localStorage.getItem('credential');
      if (!credential) {
        window.location.href = '/index.html';
      }
      try {
        const name = this.pageItems[this.pageIndex][index].commodityName;
        const spec = this.pageItems[this.pageIndex][index].specName;
        await this.$refs.check.showModal(`是否移除商品${name}(${spec})？`)
        const request = {
          credential: credential,
          specKey: this.pageItems[this.pageIndex][index].key,
          promotionKey: this.promotionKey,
          operation: RequestClient.protoRoot.ModifyOperation.OP_REMOVE
        };

        await RequestClient.modifyPromotionCommodities(request)
        this.pageItems[this.pageIndex].splice(index, 1)
        this.success('操作成功');
      } catch (e) {
        if(e.reason === 'declined') return;
        console.error(e)
        this.error(`接口错误 : ${e}`)
      }
    }
  }
}
</script>

<template>
  <div class="container main-container" v-if="display" style="z-index: 999">
    <div class="row">
      <div class="col-md-12 col-sm-12">
        <div class="close-wrapper">
          <button type="button" class="btn btn-close" @click="close"></button>
        </div>
        <div class="title-wrapper text-center">
          <p class="h3">规格列表: {{promotionName}}</p>
        </div>
        <table class="table table-striped">
          <thead>
          <tr>
            <th>商品名称</th>
            <th>规格</th>
            <th>原价</th>
            <th>折扣</th>
            <th>实际价格</th>
            <th>操作</th>
          </tr>
          </thead>
          <tbody>
            <tr class="entry" v-for="(entry, index) in pageItems[pageIndex]">
              <td>{{ entry.commodityName }}</td>
              <td>{{ entry.specName }}</td>
              <td>{{ entry.price }}</td>
              <td>{{ entry.discount }}</td>
              <td>{{ entry.benefit }}</td>
              <td>
                <div class="input-group">
                  <button type="button" class="btn btn-danger" @click="removeItem(index)">删除</button>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
        <div class="foot-wrapper w-100 ">
          <div class="input-group d-flex justify-content-center ">
            <button class="btn btn-secondary" @click="switchPage(-1)">上一页</button>
            <span class="input-group-text">{{pageIndex + 1}}</span>
            <button class="btn btn-secondary" @click="switchPage(1)">下一页</button>
          </div>
        </div>
      </div>
    </div>
  </div>
  <modal ref="check"></modal>
</template>

<style scoped>
  .main-container {
    position: absolute;
    top: 20%;
    left: 0;
    right: 0;
    margin: auto;
    background-color: white;
  }
</style>