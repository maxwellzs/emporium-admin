<script>
export default {
  data() {
    return {
      text: '',
      display: false,
      resolve: undefined,
      reject: undefined,
    }
  },
  methods: {
    showModal(text) {
      return new Promise((resolve, reject) => {
        this.resolve = resolve
        this.reject = reject
        this.display = true
        this.text = text
      })
    },
    onClick(event) {
      this.display = false
      if(event === 'confirm') {
        this.resolve()
      } else {
        this.reject({reason: 'declined'})
      }
    }
  }
}
</script>

<template>
  <div class="w-25 position-absolute modal-container" v-if="display">
    <div class="my-modal-header h-25 text-center p-1">
      <p class="h3">提示</p>
    </div>
    <div class="my-modal-body h-75 p-1 border-top d-flex justify-content-around flex-wrap">
      <div class="text-wrapper w-100 text-center p-3">{{text}}</div>
      <slot>

      </slot>
      <button type="button" class="btn btn-primary" @click="onClick('confirm')">确定</button>
      <button type="button" class="btn btn-secondary" @click="onClick('decline')">取消</button>
    </div>
  </div>
</template>

<style scoped>
.modal-container {
  z-index: 9999;
  top: 10%;
  left: 0;
  right: 0;
  margin: auto;
  border-radius: 15px;
  box-shadow: 0 4px 8px 0 rgba(0, 0, 0, 0.2);
  background-color: white;
}

</style>