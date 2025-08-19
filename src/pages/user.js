import modal from "../components/modal.vue";
import toast from "../components/toast.vue";
import {RequestClient} from "../utils.js";

export default {
    data() {
        return {
            detailInput: '',
            searchKeyword: '',
            pageItems: [[]],
            currentPage: 0,
            loadOffset: 0,
            loadFinished: false
        }
    },
    components: {
        modal,toast
    },
    methods: {
        showSuccess(text) {
            this.$refs.toast.showToast({
                text: text,
                status: 'success',
                duration: 1000
            })
        },
        showError(text) {
            this.$refs.toast.showToast({
                text: text,
                status: 'warning',
                duration: 1000
            })
        },
        async createUser() {
            try {
                this.detailInput = ''
                await this.$refs.editor.showModal("分配一个邀请码")
                if(this.detailInput.length === 0) {
                    this.showError('备注不可为空')
                    return;
                }
                const response = await RequestClient.allocateUser(this.detailInput)
                await this.$refs.information.showModal(`邀请码：${response.userID}， 将此邀请码发给合作商，请勿泄露该邀请码`)
            } catch (e) {
                if(e.reason === 'declined') return
                console.log(e)
                this.showError("接口错误")
            }
        },
        startSearch() {
            this.pageItems = [[]]
            this.currentPage = 0
            this.loadOffset = 0
            this.loadPage(0)
        },
        async loadPage(index) {
            try {
                const itemPerLoad = 20;
                let itemLoaded = 0;
                while(itemLoaded <= 20) {
                    const response =
                        await RequestClient.searchUsers(this.searchKeyword, this.loadOffset, itemPerLoad)
                    response.records.forEach(
                        /**
                         * @param record {UserRecord}
                         */
                        (record) => {
                        this.pageItems[index].push({
                            userID: record.userID,
                            nickName: record.nickname,
                            detail: record.detail,
                            activated: record.nickname.length === 0 ? '否' : '是'
                        })
                    })
                    itemLoaded += response.records.length
                    this.loadOffset += itemPerLoad
                    if(!response.more) {
                        this.loadFinished = true
                        break;
                    }
                }
            } catch (e) {
                console.log(e)
                this.showError('接口错误')
            }
        },
        async removeUser(index) {
            try {
                await this.$refs.information.showModal('确定要删除该用户吗？如果该用户已经在微信小程序内绑定，用户将无法登录')
                const userId = this.pageItems[this.currentPage][index].userID
                await RequestClient.removeUser(userId)
                this.pageItems[this.currentPage].splice(index, 1)
                this.showSuccess('操作成功')
            } catch (e) {
                if(e.reason === 'declined') return
                console.log(e)
                this.showError('接口错误')
            }
        }
    }
}