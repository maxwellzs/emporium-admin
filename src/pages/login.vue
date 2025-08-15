<script src="./login.js" />

<template>
  <div class="container">
    <div class="row login-container">
      <div class="login-box col-sm-8 offset-sm-2 offset-md-3 col-md-6">
        <h3 class="login-title">管理员登录</h3>
        <div class="input-group">
          <label class="input-label">
            <input class="form-control" type="text" placeholder="账号" v-model="username"/>
          </label>
        </div>
        <div class="input-group">
          <label class="input-label">
            <input @keydown.enter="onSubmit"
                class="form-control" type="password" placeholder="密码" v-model="password"/>
          </label>
        </div>
        <div class="button-wrapper">
          <button @click="onSubmit"
              class="login-button btn btn-primary">登录</button>
        </div>
      </div>
    </div>
  </div>
  <toast ref="toast"></toast>
</template>

<style src="./login.css" scoped/>
