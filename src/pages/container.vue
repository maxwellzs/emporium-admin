<script>
  export default {
    data() {
      return {
        activated: [true, false, false, false, false],
        currentActivated: 0
      }
    },
    mounted() {
      this.$router.replace('/commodity');
    },
    methods: {
      switchTab(index) {
        if(this.currentActivated === index) {return}
        this.activated[this.currentActivated] = false;
        this.activated[index] = true;
        this.currentActivated = index
      }
    }
  }
</script>

<template>
  <div class="menu-bar">
    <ul class="menu-wrapper navbar-nav">
      <li @click="switchTab(0)"
          v-bind:class="`menu navbar-nav ${activated[0]?'active':''}`">
        <router-link to="/commodity">商品管理</router-link>
      </li>
      <li @click="switchTab(1)"
          v-bind:class="`menu navbar-nav ${activated[1]?'active':''}`">
        <router-link to="/category">商品类别</router-link>
      </li>
      <li @click="switchTab(2)"
          v-bind:class="`menu navbar-nav ${activated[2]?'active':''}`">
        <router-link to="/finance">财务统计</router-link>
      </li>
      <li @click="switchTab(3)"
          v-bind:class="`menu navbar-nav ${activated[3]?'active':''}`">
        <router-link to="/promotion">活动管理</router-link>
      </li>
      <li @click="switchTab(4)"
          v-bind:class="`menu navbar-nav ${activated[4]?'active':''}`">
        <router-link to="/user">用户管理</router-link>
      </li>
    </ul>
  </div>
  <keep-alive>
    <router-view>
    </router-view>
  </keep-alive>
</template>

<style scoped>
.menu-bar {
  width: 100vw;
  height: 8vh;
  box-shadow: 0 4px 8px 0 rgba(0, 0, 0, 0.2);

}

.menu {
  text-decoration: none;
  font-weight: bold;
  height: 8vh;
  display: flex;
  flex-direction: row;
  align-items: center;
}

.active {
  border-bottom: black solid thick;
}

.menu-wrapper {
  width: 100vw;
  height: 100%;
  display: flex;
  flex-direction: row;
  justify-content: space-around;
  align-items: center;
}

</style>