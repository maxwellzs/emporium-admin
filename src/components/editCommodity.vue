<script>


import {DecimalUtils, RequestClient} from "../utils.js";
import toast from "./toast.vue";
import modal from "./modal.vue"

export default {
  data() {
    return {
      detailKey: '',
      commodityName: '',
      specs: [],
      editorSpecName: '',
      editorSpecPrice: '',
      editorSpecCost: '',
      editorSpecStock: 0,
      editFailed: false,
      modified: false,
      display: false,
      success: undefined,
      error: undefined,
    }
  },
  methods: {
    profit(p1, p2) {
      return DecimalUtils.decimalToString(DecimalUtils.minus(p1, p2));
    },
    priceToString(price) {
      return DecimalUtils.decimalToString(price);
    },
    navigateBack: function () {
      this.display = false
    },
    showError(text) {
      this.error(text)
    },
    showSuccess(text) {
      this.success(text)
    },
    deleteSpec(index) {
      this.modified = true;
      this.specs[index].deleted = !this.specs[index].deleted;
    },
    validateInput(price, cost) {
      if(this.editorSpecName === '' || this.editorSpecName.length > 100) {
        throw '名称不可为空或者超过100字符'
      }

      if(DecimalUtils.compare(price, cost)) {
        throw '成本不可低于售价'
      }
      const stock = parseInt(this.editorSpecStock)
      if(stock < 0) {
        throw '库存不可为负数'
      }
    },
    async submitChange() {
      try {
        await this.$refs.confirm.showModal('是否提交并保存所有的更改？')
        const credential = localStorage.getItem('credential')
        if(!credential) {
          window.location.href = '/index.html'
        }
        // gather changes
        const key = this.detailKey
        const ModifyOperation = RequestClient.protoRoot.ModifyOperation
        const modifications = [];
        this.specs.forEach(spec => {
          if(spec.created) {
            modifications.push({
              specName: spec.name,
              specKey: spec.key,
              basePrice: spec.basePrice,
              cost: spec.cost,
              stock: spec.stock,
              operation: ModifyOperation.OP_ADD
            })
          } else if(spec.modified) {
            modifications.push({
              specName: spec.name,
              specKey: spec.key,
              basePrice: spec.basePrice,
              cost: spec.cost,
              stock: spec.stock,
              operation: ModifyOperation.OP_MODIFY
            })
          } else if(spec.deleted) {
            modifications.push({
              specKey: spec.key,
              operation: ModifyOperation.OP_REMOVE
            })
          }
        })
        console.log(modifications)
        // try submit changes
        await RequestClient.modifyCommoditySpecs(credential, key, modifications)
        // if submit succeeded, reset view
        await this.loadDetail()
        this.modified = false;
        this.showSuccess('操作成功！')
      } catch (e) {
        if(e.reason === 'declined') {
          return;
        } else if(e.status === 401) {
          window.location.href = '/index.html'
        } else if(e.status === 403) {
          this.showError('您的权限不足')
        } else {
          console.log(e)
          this.showError('接口错误')
        }
      }
    },
    async modifySpec(index) {
      this.modified = true;
      this.editorSpecName = this.specs[index].name;
      this.editorSpecPrice = DecimalUtils.decimalToString(this.specs[index].basePrice);
      this.editorSpecCost = DecimalUtils.decimalToString(this.specs[index].cost);
      this.editorSpecStock = this.specs[index].stock;
      try {
        await this.$refs.modal.showModal("规格修改")
        const price = DecimalUtils.fromString(this.editorSpecPrice)
        const cost = DecimalUtils.fromString(this.editorSpecCost)

        this.validateInput(price, cost)

        this.specs[index].name = this.editorSpecName
        this.specs[index].cost = cost
        this.specs[index].basePrice = price
        this.specs[index].stock = this.editorSpecStock
        this.specs[index].modified = true
      } catch (e) {
        if(e.reason === "declined") {
          return;
        }
        this.showError(e)
      }
    },
    async createSpec() {
      this.modified = true;
      if(!this.editFailed) {
        this.editorSpecName = "";
        this.editorSpecPrice = "";
        this.editorSpecCost = "";
        this.editorSpecStock = 0;
      }
      try {
        await this.$refs.modal.showModal("创建一个新规格")
        const price = DecimalUtils.fromString(this.editorSpecPrice)
        const cost = DecimalUtils.fromString(this.editorSpecCost)

        this.validateInput(price, cost)
        this.specs.push({
          name: this.editorSpecName,
          key: '',
          cost: cost,
          stock: this.editorSpecStock,
          basePrice: price,
          deleted: false,
          created: true,
          modified: false
        })

        this.editFailed = false;
      } catch (e) {
        if(e.reason === "declined") {
          return;
        }
        this.showError(e)
        this.editFailed = true;
      }
    },
    async loadDetail() {
      this.specs = [];
      this.editorSpecName = "";
      this.editorSpecPrice = "";
      this.editorSpecCost = "";
      this.editorSpecStock = 0;
      try {
        const response = await RequestClient.getCommodityDetail(this.detailKey)
        response.digests.forEach(
            /**
             * @param item {CommoditySpecDigest}
             */
            item => {
              this.specs.push({
                name: item.specName,
                key: item.specKey,
                cost: item.cost,
                stock: item.stock,
                basePrice: item.basePrice,
                deleted: false,
                created: false,
                modified: false
              })
            })
        console.log(response)
      } catch (e) {
        console.log(e)
        this.showError('接口错误')
      }
    },
    toggle(key, name, success, error) {
      this.detailKey = key;
      this.commodityName = name;
      this.display = true
      this.success = success;
      this.error = error;
      this.loadDetail();
    }
  },
  components: {
    toast, modal
  }
}
</script>

<template>
  <div class="container" v-if="display">
    <div class="row m-3 editor-wrapper">
      <div class="main-container flex-wrap align-content-start
       col-md-10 col-sm-12 offset-md-1">
        <div class="w-100 d-flex justify-content-start">
          <button class="btn btn-close" @click="navigateBack"></button>
        </div>
        <div class="title-wrapper w-100 text-center">
          <p class="h3">商品名称: {{ commodityName }}</p>
        </div>
        <div class="w-100 p-2">
          <table class="table">
            <thead>
            <tr>
              <th>规格名称</th>
              <th>单价</th>
              <th>成本</th>
              <th>利润</th>
              <th>库存</th>
              <th>操作</th>
            </tr>
            </thead>
            <tbody>
            <tr class="entry" v-for="(entry,index) in specs">
              <td>
                <mark v-if="entry.created || entry.modified">
                  {{entry.name}}
                </mark>
                <p v-else>
                  {{entry.name}}
                </p>
              </td>
              <td>{{priceToString(entry.basePrice)}}</td>
              <td>{{priceToString(entry.cost)}}</td>
              <td>{{profit(entry.basePrice, entry.cost)}}</td>
              <td>{{entry.stock}}</td>
              <td>
                <div class="btn-group">
                  <button class="btn btn-primary" @click="modifySpec(index)">修改</button>
                  <button class="btn btn-danger" @click="deleteSpec(index)" v-if="!entry.deleted">删除</button>
                  <button class="btn btn-secondary" @click="deleteSpec(index)" v-else>撤销</button>
                </div>
              </td>
            </tr>
            </tbody>
          </table>
        </div>
        <div class="w-100 p-2 d-flex justify-content-center">
          <div class="btn-group">
            <button class="btn btn-success" @click="createSpec">创建规格</button>
            <button class="btn btn-success" v-if="modified" @click="submitChange">提交更改</button>
            <button class="btn btn-secondary" v-else>提交更改</button>
          </div>
        </div>
      </div>
    </div>
  </div>
  <modal ref="modal">
    <div class="form-control">
      <label class="form-label">
        规格名称
      </label>
      <input class="form-control" type="text" v-model="editorSpecName" />
      <label class="form-label">
        规格单价
      </label>
      <input class="form-control" type="text" v-model="editorSpecPrice" />
      <label class="form-label">
        规格成本（每件）
      </label>
      <input class="form-control" type="text" v-model="editorSpecCost" />
      <label class="form-label">
        库存
      </label>
      <input class="form-control" type="number" v-model="editorSpecStock" />
    </div>
  </modal>
  <modal ref="confirm">

  </modal>
</template>

<style scoped>
.main-container {
  border-radius: 15px;
  box-shadow: 0 10px 20px rgba(0, 0, 0, 0.2);
  display: flex;
  flex-direction: row;
  justify-content: flex-start;
  background-color: white;
  z-index: 8000;
}

</style>