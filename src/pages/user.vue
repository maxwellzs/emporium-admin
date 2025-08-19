<template>
  <div class="container main-container">
    <div class="row">
      <div class="col-12">
        <div class="text-wrap text-center mt-2 mb-2">
          <p class="h3">用户管理</p>
        </div>
        <div class="btn-group">
          <button class="btn btn-success" @click="createUser">创建新用户</button>
        </div>
        <div class="input-group mt-3 mb-3">
          <span class="input-group-text">按照备注搜索</span>
          <input class="form-control" type="text" placeholder="输入关键词"
                 @keydown.enter="startSearch" v-model="searchKeyword"/>
          <button class="btn btn-primary" @click="startSearch">搜索</button>
        </div>
        <table class="table table-striped">
          <thead>
          <tr>
            <th>邀请码</th>
            <th>是否激活</th>
            <th>备注</th>
            <th>昵称</th>
            <th>操作</th>
          </tr>
          </thead>
          <tbody>
          <tr class="table-row" v-for="(entry, index) in pageItems[currentPage]">
            <td>{{ entry.userID }}</td>
            <td>{{ entry.activated }}</td>
            <td>{{ entry.detail }}</td>
            <td>{{ entry.nickName }}</td>
            <td>
              <div class="btn-group">
                <button class="btn btn-danger" @click="removeUser(index)">删除用户</button>
              </div>
            </td>
          </tr>
          </tbody>
        </table>
        <div class="input-group d-flex justify-content-center">
          <button class="btn btn-secondary">上一页</button>
          <span class="input-group-text">{{currentPage + 1}}</span>
          <button class="btn btn-secondary">下一页</button>
        </div>
      </div>
    </div>
  </div>
  <toast ref="toast"></toast>
  <modal ref="editor">
    <span>为新用户备注，用于检索用户。该备注对用户不可见</span>
    <textarea class="form-control " type="text" placeholder="备注" v-model="detailInput"/>
  </modal>
  <modal ref="information"></modal>
</template>
<script src="./user.js"></script>
<style scoped>
.main-container {
  position: absolute;
  top: 10%;
  left: 0;
  right: 0;
  margin: auto;
  border-radius: 15px;
  box-shadow: 0 10px 20px rgba(0, 0, 0, 0.3);
}
</style>