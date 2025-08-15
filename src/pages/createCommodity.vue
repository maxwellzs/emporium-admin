<script>
import toast from "../components/toast.vue";
import {RequestClient} from "../utils.js";

export default {
  data() {
    return {
      name: '',
      producer: '',
      detail: ''
    }
  },
  components: {
    toast
  },
  methods: {
    navigateBack() {
      this.$router.replace('/commodity')
    },
    showSuccess(text) {
      this.$refs.toast.showToast({
        title: '错误',
        text: text,
        status: 'success',
        duration: 1000
      });
    },
    showError(text) {
      this.$refs.toast.showToast({
        title: '错误',
        text: text,
        status: 'warning',
        duration: 1000
      });
    },
    async createOnClick() {
      const credential = localStorage.getItem('credential')
      if (!credential) {
        window.location.href = '/index.html';
      }
      if (this.name === '' || this.name.length > 100) {
        this.showError("名称不可为空或者超过100个字符")
        return;
      }
      if (this.producer === '' || this.producer.length > 100) {
        this.showError("制造商不可为空或者超过100个字符")
        return;
      }
      if (this.detail === '') {
        this.showError("详情不可为空")
        return;
      }
      try {
        const response = await RequestClient.createCommodity(credential, this.name, this.producer, this.detail);
        this.showSuccess("创建成功")
        setTimeout(()=> {
          this.$router.replace('/commodity')
        }, 1000)
      } catch (e) {
        console.log(e)
        this.showError(e.message)
        if (e.status === 401) {
          // make user login again
          window.location.href = '/index.html';
        }
      }
    }
  }
}
</script>

<template>
  <div class="container">
    <div class="row">
      <div class="form-box col-md-8 col-sm-10 offset-md-2 offset-sm-1">
        <button class="btn btn-close btn-sm" @click="navigateBack"></button>
        <h3 class="form-title">创建一个商品</h3>
        <div class="w-100 p-3">
          <div class="w-100">
            <label for="name" class="form-label">商品名称</label>
            <input type="text" class="form-control" id="name" v-model="name"
                   placeholder="输入商品名称" name="name"/>
          </div>
          <div class="w-100">
            <label for="name" class="form-label">制造商</label>
            <input type="text" class="form-control" id="name" v-model="producer"
                   placeholder="输入商品制造商" name="name"/>
          </div>
          <div class="w-100">
            <label for="name" class="form-label">商品详情</label>
            <textarea type="text" class="form-control" id="name" v-model="detail"
                      placeholder="输入商品详情" name="name"/>
          </div>
          <div class="w-100 justify-content-center m-2">
            <button @click="createOnClick"
                    class="btn btn-success">创建商品
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
  <toast ref="toast"></toast>
</template>

<style scoped>
.form-box {
  padding: 25px;
  margin-top: 10vh;
  border-radius: 10px;
  box-shadow: 0 4px 8px 0 rgba(0, 0, 0, 0.2), 0 6px 20px 0 rgba(0, 0, 0, 0.19);
  display: flex;
  flex-direction: row;
  justify-content: flex-start;
  align-content: space-around;
  flex-wrap: wrap;
}

.form-title {
  width: 100%;
  text-align: center;
}

form {
  width: 90%;
  display: flex;
  flex-wrap: wrap;
  flex-direction: row;
  justify-content: center;
  align-content: space-around;
}
</style>