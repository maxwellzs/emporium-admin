<script src="./category.js"></script>
<template>
  <div class="container">
    <div class="row">
      <div class="m-5 d-flex justify-content-center
      main-container col-md-10 offset-md-1 col-sm-12 flex-wrap">
        <p class="text-center w-100">注：请在”商品管理“页面将特定的商品加入类别中</p>
        <div class="btn-group">
          <button class="btn btn-success" @click="createCategory">创建新类别</button>
        </div>
        <table class="table">
          <thead>
          <tr>
            <th>类别名称</th>
            <th>类别详情</th>
            <th>图标链接</th>
            <th>是否在首页展示</th>
            <th>操作</th>
          </tr>
          </thead>
          <tbody>
          <tr v-for="(entry, index) in categories">
            <td>{{entry.name}}</td>
            <td>{{entry.detail}}</td>
            <td><img v-bind:src="entry.src" alt=""/></td>
            <td>
              <mark v-if="entry.prioritized">是</mark>
              <p v-else>否</p>
            </td>
            <td>
              <div class="btn-group">
                <button class="btn btn-primary" @click="editCategory(index)">修改</button>
                <button class="btn btn-success" @click="toggleImageEditor(index)">修改图片</button>
                <button class="btn btn-danger" @click="deleteCategory(index)">删除</button>
              </div>
            </td>
          </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
  <toast ref="toast"></toast>
  <modal ref="editor">
    <div class="form-control">
      <label class="form-label">
        类别名称
      </label>
      <input class="form-control" v-model="editorCategoryName"/>
      <label class="form-label">
        类别详情
      </label>
      <textarea class="form-control" v-model="editorCategoryDetail"/>
      <label class="form-label m-3">
        在首页展示
        <input class="form-check-input" type="checkbox" v-model="editorCategoryPrioritized"/>
      </label>
    </div>
  </modal>
  <modal ref="options">
  </modal>
  <image-editor ref="imageEditor"></image-editor>
</template>
<style scoped src="./category.css"></style>