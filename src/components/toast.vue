<script lang="js">
import "bootstrap/dist/css/bootstrap.css";


export default {
  data() {
    return {
      display: false,
      title: '',
      text: '',
      status: ''
    }
  },
  methods: {
    showToast(options) {
      if(this.display){return}
      this.title = options.title;
      this.text = options.text;
      this.display = true;
      this.status = options.status;
      setTimeout(() => {
        this.display = false;
      }, options.duration === undefined ? 1000 : options.duration);
    }
  }
}
</script>

<template>
  <transition name="fade" v-if="display">
    <div v-bind:class="'toast-container position-absolute toast show w-25 ' + status"
         role="alert" aria-atomic="true">
      <div class="toast-header">
        <strong>{{ title }}</strong>
      </div>
      <div class="toast-body">
        <p>{{text}}</p>
      </div>
    </div>
  </transition>
</template>

<style scoped>
  .fade-enter-active, .fade-leave-active {
    transition: opacity 2.5s ease;
  }

  .fade-enter, .fade-leave-to {
    opacity: 0;
  }

  .toast-container {
    top: 10%;
    left: 0;
    right: 0;
    margin: auto;
  }

  .toast-body {
    z-index: 100000;
    text-align: center;
  }

  .warning {
    background-color: rgba(228, 54, 54, 0.9);
    color: white;
  }

  .success {
    background-color: rgba(76, 175, 80, 0.9);
  }
</style>