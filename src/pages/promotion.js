import toast from "../components/toast.vue";
import {RequestClient} from "../utils.js";
import modal from "../components/modal.vue";
import promotionCommodities from "../components/promotionCommodities.vue";
import promotionEditors from "../components/promotionEditors.vue";
import imageEditor from "../components/imageEditor.vue";


export default {
    data() {
        return {
            promotions: [],
            editorName: '',
            editorDate: new Date(),
        }
    },
    components: {
        toast, modal, promotionCommodities, promotionEditors, imageEditor
    },
    async mounted() {
        await this.loadPromotions()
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
        async loadPromotions() {
            const itemsPerLoad = 20;
            try {
                while(true) {
                    const response = await RequestClient.getPromotions(this.promotions.length, itemsPerLoad);
                    response.promotions.forEach(
                        /**
                         * @param promotion {PromotionBriefInfo}
                         */
                        promotion => {
                        this.promotions.push({
                            name: promotion.promotionName,
                            key: promotion.promotionKey,
                            src: RequestClient.makeResourceURL(promotion.bannerURI),
                            time: new Date(promotion.dueTime).toLocaleDateString(),
                            date: new Date(promotion.dueTime)
                        });
                    })
                    console.log(`loaded ${response.promotions.length} promotions`)
                    if(response.promotions.length < itemsPerLoad) {
                        break;
                    }
                }
            } catch (e) {
                console.error(e)
                this.showError("接口错误")
            }
        },
        getTimeString(date) {
            const year = date.getUTCFullYear()
            const month = (date.getUTCMonth() + 1 < 10 ? '0' + date.getUTCMonth() : date.getUTCMonth() + 1)
            const day = (date.getUTCDate() < 10 ? '0' + date.getUTCDate() : date.getUTCDate())
            return `${year}-${month}-${day}`
        },
        async toggleEditor(index) {
            this.editorName = this.promotions[index].name;
            const date = this.promotions[index].date;
            this.editorDate = this.getTimeString(date);
            const credential = localStorage.getItem('credential');
            if (!credential) {
                window.location.href = '/index.html';
            }
            try {
                await this.$refs.editor.showModal("编辑信息")
                const name = this.editorName
                let epoch
                if(typeof this.editorDate === 'object') {
                    epoch = this.editorDate.getTime();
                } else {
                    epoch = new Date(this.editorDate).getTime();
                }
                const request = {
                    credential: credential,
                    promotionKey: this.promotions[index].key,
                    promotionName: name,
                    promotionDetail: '',
                    dueTime: epoch,
                    operation: RequestClient.protoRoot.ModifyOperation.OP_MODIFY
                }
                console.log(request)
                await RequestClient.modifyPromotion(request)
                this.showSuccess('操作成功')
                this.promotions[index].name = name;
                this.promotions[index].time = new Date(epoch).toLocaleDateString();
            } catch (e) {
                if(e.reason === 'declined') return
                if(e.status === 401) {
                    window.location.href = '/index.html'
                }
                this.showError('接口错误')
            }
        },
        async toggleCreate() {
            const credential = localStorage.getItem('credential');
            if (!credential) {
                window.location.href = '/index.html';
            }
            try {
                await this.$refs.editor.showModal("创建新活动")
                const name = this.editorName
                let epoch
                if(typeof this.editorDate === 'object') {
                    epoch = this.editorDate.getTime();
                } else {
                    epoch = new Date(this.editorDate).getTime();
                }
                const request = {
                    credential: credential,
                    promotionName: name,
                    promotionDetail: '',
                    dueTime: epoch,
                    operation: RequestClient.protoRoot.ModifyOperation.OP_ADD
                }
                console.log(request)
                await RequestClient.modifyPromotion(request)
                this.showSuccess('操作成功')
                // refresh the promotion lists
                this.promotions = [];
                await this.loadPromotions();
            } catch (e) {
                if(e.reason === 'declined') return
                if(e.status === 401) {
                    window.location.href = '/index.html'
                }
                this.showError('接口错误')
            }
        },
        async onDelete(index) {
            const credential = localStorage.getItem('credential');
            if (!credential) {
                window.location.href = '/index.html';
            }
            try {
                const name = this.promotions[index].name;
                const key = this.promotions[index].key;
                await this.$refs.check.showModal(`是否要删除活动${name}`)
                const request = {
                    credential: credential,
                    promotionKey: key,
                    operation: RequestClient.protoRoot.ModifyOperation.OP_REMOVE
                }
                await RequestClient.modifyPromotion(request)
                this.promotions.splice(index, 1);
                this.showSuccess('操作成功')
            } catch (e) {
                if(e.reason === 'declined') return
                if(e.status === 401) {
                    window.location.href = '/index.html'
                }
                this.showError('接口错误')
            }
        },
        toggleList: function (index) {
            const name = this.promotions[index].name;
            const key = this.promotions[index].key;
            this.$refs.list.toggle(key, name, this.showSuccess, this.showError);
        },
        toggleEdit(index) {
            const name = this.promotions[index].name;
            const key = this.promotions[index].key;
            this.$refs.search.toggle(key, name, this.showSuccess, this.showError)
        },
        async toggleImageEditor(index) {
            const key = this.promotions[index].key;
            const result = await this.$refs.imageEditor.toggle(this.showSuccess, this.showError, 3, 1, 'promotion', key)
            if(result.state) {
                this.promotions[index].src = result.src
            }
        }
    }
}