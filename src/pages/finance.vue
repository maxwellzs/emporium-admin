<template>
  <div class="container">
    <div class="row">
      <div class="col-md-12 col-sm-12 main-container p-3">
        <div class="title-wrapper text-center">
          <p class="h3">财务统计</p>
        </div>
        <div class="input-group">
          <span class="input-group-text">查询条件</span>
          <select class="form-select" v-model="selection">
            <option :value="0">一个月内</option>
            <option :value="1">三个月内</option>
            <option :value="2">一年内</option>
            <option :value="3">全部时间</option>
          </select>
          <button class="btn btn-primary" @click="startSearch(false)">提交搜索</button>
        </div>
        <div class="input-group mt-2 mb-2">
          <span class="input-group-text">起始月</span>
          <input class="form-control" type="month" placeholder="自定义日期" v-model="inputStart"/>
          <span class="input-group-text">终止月</span>
          <input class="form-control" type="month" placeholder="自定义日期" v-model="inputEnd"/>
          <button class="btn btn-primary" @click="startSearch(true)">自定义搜索</button>
        </div>
        <div class="check-wrapper mt-2 mb-2" >
          <div class="form-check-inline">
            <input type="radio" class="form-check-input" name="optradio" v-model="category" :value="0" checked>所有订单
          </div>
          <div class="form-check-inline">
            <input type="radio" class="form-check-input" name="optradio" v-model="category" :value="1">待支付
          </div>
          <div class="form-check-inline">
            <input type="radio" class="form-check-input" name="optradio" v-model="category" :value="2">待配送
          </div>
          <div class="form-check-inline">
            <input type="radio" class="form-check-input" name="optradio" v-model="category" :value="3">已收货
          </div>
        </div>
        <table class="table">
          <thead>
          <tr>
            <th>订单号</th>
            <th>订单状态</th>
            <th>订单金额</th>
            <th>利润</th>
            <th>操作</th>
          </tr>
          </thead>
          <tbody>
          <tr class="table-row" v-for="(entry, index) in orders[category]">
            <td>{{ entry.key }}</td>
            <td>{{ entry.state }}</td>
            <td>{{ entry.price }}</td>
            <td>{{ entry.benefit }}</td>
            <td>
              <div class="btn-group">
                <button class="btn btn-primary" @click="toggleDetail(index)">明细</button>
              </div>
            </td>
          </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
  <div class="container position-absolute detail-container" v-if="detailDisplay">
    <div class="row">
      <div class="col-md-12 col-sm-12 p-3">
        <div>
          <button class="btn btn-close" @click="detailDisplay = false"></button>
        </div>
        <div class="title-wrapper text-center">
          <p class="h3">账单明细</p>
        </div>
        <div>
          <span>用户备注：</span>
          <pre>{{userDetail}}</pre>
          <span>用户昵称：</span>
          <pre>{{userNickname}}</pre>
          <span>配送地址：</span>
          <pre>{{ currentAddress }}</pre>
        </div>
        <table class="table table-striped">
          <thead>
          <tr>
            <th>商品名称</th>
            <th>商品规格</th>
            <th>数目</th>
            <th>实际收款</th>
            <th>利润</th>
          </tr>
          </thead>
          <tbody>
          <tr class="table-row" v-for="entry in details">
            <td>{{ entry.commodityName }}</td>
            <td>{{ entry.specName }}</td>
            <td>{{ entry.amount }}</td>
            <td>{{ entry.actualPrice }}</td>
            <td>{{ entry.benefit }}</td>
          </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
  <toast ref="toast"></toast>
</template>
<script src="./finance.js"/>
<style scoped src="./finance.css"/>