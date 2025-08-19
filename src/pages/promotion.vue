<template>
  <div class="container">
    <div class="row w-100">
      <div class="col-md-12 col-sm-12 main-container m-2">
        <div class="title-wrapper text-center">
          <p class="h3">活动管理</p>
        </div>
        <div class="create-wrapper">
          <button class="btn btn-success" @click="toggleCreate">创建新活动</button>
        </div>
        <div class="table-wrapper w-100 p-2">
          <table class="table">
            <thead>
              <tr>
                <th>活动名称</th>
                <th>活动图片</th>
                <th>到期时间</th>
                <th>操作</th>
              </tr>
            </thead>
            <tbody>
              <tr class="entry-wrapper" v-for="(entry, index) in promotions">
                <td>{{ entry.name }}</td>
                <td><img class="icon-image" alt="" v-bind:src="entry.src"></td>
                <td>{{ entry.time }}</td>
                <td>
                  <div class="button-wrapper btn-group">
                    <button type="button" class="btn btn-primary" @click="toggleEditor(index)">修改</button>
                    <button type="button" class="btn btn-success" @click="toggleImageEditor(index)">修改图片</button>
                    <button type="button" class="btn btn-danger" @click="onDelete(index)">删除</button>
                    <button type="button" class="btn btn-info" @click="toggleList(index)">商品列表</button>
                    <button type="button" class="btn btn-info" @click="toggleEdit(index)">添加商品</button>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  </div>
  <toast ref="toast" style="z-index: 99999;"></toast>
  <modal ref="editor" style="z-index: 9999;">
    <div class="input-group">
      <span class="input-group-text">活动名称</span>
      <input class="form-control" type="text" v-model="editorName"/>
    </div>
    <div class="input-group">
      <label class="input-group-text">截至日期</label>
      <input class="form-control" type="date" v-model="editorDate"/>
    </div>
  </modal>
  <modal ref="check" style="z-index: 9999;">
  </modal>
  <promotion-commodities ref="list"></promotion-commodities>
  <promotion-editors ref="search"></promotion-editors>
  <image-editor ref="imageEditor"></image-editor>
</template>
<script src="./promotion.js"/>
<style scoped src="./promotion.css"/>