<script>
import VueCropper from 'vue-cropperjs';
import 'cropperjs/dist/cropper.css'
import {RequestClient} from "../utils.js";

export default {
  data() {
    return {
      imageSrc: '',
      previewSrc: '',
      showEditor: false,
      display: false,
      success: undefined,
      error: undefined,
      ratio: '',
      resourceKey: '',
      type: '',
      ratioVal: 0,
      onClose: undefined
    }
  },
  components: {
    VueCropper
  },
  methods: {
    preview() {
      this.previewSrc = this.$refs.cropper.getCroppedCanvas().toDataURL();
    },
    async selectImage(e) {
      const file = e.target.files[0]
      if(file.type.indexOf('image') === -1) {
        this.error('请选择图片文件')
        return
      }

      if(typeof FileReader === 'function') {
        const reader = new FileReader()
        try {
          this.imageSrc = await new Promise((resolve, reject) => {
            reader.readAsDataURL(file)
            reader.onload = (event) => {
              resolve(event.target.result)
            }
            reader.onerror = (event) => {
              reject(event.target.error)
            }
          })
        } catch (error) {
          console.log(error)
          this.error('无法读取该文件')
          return
        }


      } else {
        this.error('当前浏览器没有读文件功能，请选择：Chrome138+, Edge137+, Safari18.4+, Opera11.5+')
        return
      }

      this.showEditor = true

    },
    toggle(success, error, ratio1, ratio2, type, key) {
      this.success = success
      this.error = error
      this.ratio = `${ratio1} / ${ratio2}`
      this.ratioVal = ratio1 / ratio2;
      this.type = type
      this.resourceKey = key
      this.display = true
      return new Promise((resolve, reject) => {
        this.onClose = resolve
      })
    },
    close(status) {
      this.display = false
      this.showEditor = false
      this.onClose(status)
    },
    async upload() {
      try {
        const canvas = this.$refs.cropper.getCroppedCanvas()
        const result = await new Promise((resolve, reject) => {
          canvas.toBlob(async (result) => {
            if(!result instanceof Blob) {
              reject(result)
            }
            resolve(await result.arrayBuffer())
          }, 'image/jpeg')
        })

        this.success('正在处理中')
        await RequestClient.uploadResource(this.type, this.resourceKey, 'jpeg', result)
        this.success('操作成功')
        this.close({state: true,
        src: canvas.toDataURL()})
      } catch (e) {
        console.log(e)
        this.error('编辑器错误')
        this.close({state: false})
      }
    }
  }
}
</script>

<template>
  <div class="container main-container" v-if="display">
    <div class="row">
      <div class="col-12">
        <button class="btn btn-close" @click="close({state: false})"></button>
      </div>
      <div class="col-12">
        <div class="text-center mt-2 mb-2">
          <p class="h3">裁剪图片</p>
        </div>
      </div>
      <div class="col-12 d-flex justify-content-center mt-3 mb-3">
        <div class="input-group">
          <input class="form-control" type="file" @change="selectImage"/>
        </div>
      </div>
      <div class="col-12 text-center" v-if="showEditor">
        <p class="h5">编辑器</p>
      </div>
      <div class="col-12 d-flex justify-content-center" v-if="showEditor">
        <vue-cropper class="cropper"
            v-bind:aspect-ratio="ratioVal"
            v-bind:src="imageSrc"
            ref="cropper"
            alt="原图"
        ></vue-cropper>
      </div>
      <div class="col-12 text-center" v-if="showEditor">
        <p class="h5">预览图</p>
      </div>
      <div class="col-12 d-flex justify-content-center" v-if="showEditor">
        <img class="preview-image"
             alt="预览图"
             v-bind:style="`aspect-ratio: ${ratio}`"
             v-bind:src="previewSrc"/>
      </div>
      <div class="col-12 d-flex justify-content-center">
        <div class="btn-group ">
          <button class="btn btn-success" @click="upload">上传</button>
          <button class="btn btn-info" @click="preview">预览</button>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.main-container {
  left: 0;
  right: 0;
  top: 20%;
  position: absolute;
  box-shadow: 0 4px 8px 0 rgba(0, 0, 0, 0.2), 0 6px 20px 0 rgba(0, 0, 0, 0.19);
  border-radius: 10px;
  background-color: #fff;
  z-index: 999;
}

.preview-image {
  height: 150px;
  box-shadow: 0 4px 8px 0 rgba(0, 0, 0, 0.2), 0 6px 20px 0 rgba(0, 0, 0, 0.19);
}

.cropper {
  height: 60%
}
</style>