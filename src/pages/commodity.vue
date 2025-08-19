<script src="./commodity.js"/>

<template>
  <div class="container">
    <div class="row">
      <div class="tool-wrapper col-md-10 col-sm-12 offset-md-1 d-flex flex-row flex-wrap">
        <input class="search-input form-control" @keydown.enter="onSearchItems"
               v-model="keyword"
               placeholder="搜索商品"/>
        <div class="btn-group">
          <button class="btn btn-secondary" @click="onSearchItems"
                  type="submit">搜索商品</button>
          <button class="btn btn-success" @click="createCommodityOnClick"
                  type="submit">创建商品</button>
        </div>
        <div class="form-control d-flex flex-row flex-wrap">
          <div class="input-group">
            <p>库存阈值：</p>
            <label class="w-25">
              <input class="form-control w-100" type="number" v-model="stockThreshold"/>
            </label>
            <button class="btn btn-secondary"
                    type="submit" @click="onSearchMissingImage">搜索缺少图片的商品</button>
            <button class="btn btn-success" @click="onSearchMissingStock">搜索库存少的商品</button>
          </div>
        </div>
      </div>
    </div>
    <div class="row">
      <div class="body-wrapper col-md-10 col-sm-12 offset-md-1">
        <div class="list-wrapper">
          <table class="table">
            <thead>
            <tr>
              <th>商品名称</th>
              <th>缩略图</th>
              <th>详细图</th>
              <th>操作</th>
            </tr>
            </thead>
            <tbody>
            <tr class="entry-wrapper" v-for="(entry, index) in pageItems[currentPage]">
              <td>{{ entry.name }}</td>
              <td><img v-bind:src="entry.brief" alt=""/></td>
              <td><img v-bind:src="entry.detail" alt=""/></td>
              <td>
                <div class="btn-group action-bar">
                  <button type="button" class="btn btn-danger" @click="onRemoveItem(index)">删除商品</button>
                  <button type="button" class="btn btn-primary" @click="toggleImageEditor(index)">修改图片</button>
                  <button type="button" class="btn btn-success" @click="onEditItem(index)">库存管理</button>
                  <button type="button" class="btn btn-success" @click="toggleCategoryEditor(index)">修改类别</button>
                </div>
              </td>
            </tr>
            </tbody>
          </table>
        </div>
        <div class="button-wrapper">
          <div class="btn-group">
            <button class="btn btn-light" type="button" @click="onPageChange(-1)">上一页</button>
            <span class="input-group-text">{{currentPage + 1}}</span>
            <button class="btn btn-light" type="button" @click="onPageChange(1)">下一页</button>
          </div>
        </div>
      </div>
    </div>
  </div>
  <toast ref="toast" style="z-index: 99999;"></toast>
  <modal ref="modal"></modal>
  <div class="editor-wrapper">
    <edit-commodity ref="editor"></edit-commodity>
  </div>
  <modal ref="categoryEditor">
    <div class="form-control">
      <div class="category-entry" v-for="(entry, index) in categories">
        <span class="badge bg-primary">{{entry.name}}</span>
        <input class="form-check-input" type="checkbox" v-model="categoryChecked[index]"/>
      </div>
    </div>
  </modal>
  <image-editor ref="imageEditor">

  </image-editor>
</template>

<style scoped src="./commodity.css"/>