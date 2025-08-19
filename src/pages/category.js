import {RequestClient} from "../utils.js";
import toast from "../components/toast.vue";
import modal from "../components/modal.vue";
import imageEditor from "../components/imageEditor.vue";

export default {
    data() {
        return {
            categories: [],
            editorCategoryName: '',
            editorCategoryDetail: '',
            editorCategoryPrioritized: false
        }
    },
    components: {
        toast, modal, imageEditor
    },
    methods: {
        showError(text) {
            this.$refs.toast.showToast({
                text: text,
                duration: 1000,
                status: 'warning'
            })
        },
        showSuccess(text) {
            this.$refs.toast.showToast({
                text: text,
                duration: 1000,
                status: 'success'
            })
        },
        validateInput(create = true) {
            if(create) {
                this.categories.forEach(category => {
                    if(category.name === this.editorCategoryName) {
                        throw '类别不可重名'
                    }
                })
            }
            if(this.editorCategoryName.length === 0 ||
            this.editorCategoryName.length > 100) {
                throw '类别名称不可为空或者大于100字符'
            }
            if(this.editorCategoryDetail.length === 0) {
                throw '类别详情不可为空'
            }
        },
        async editCategory(index) {
            try {
                let credential = localStorage.getItem('credential')
                if(!credential) {
                    window.location.href = '/index.html'
                }
                this.editorCategoryName = this.categories[index].name;
                this.editorCategoryDetail = this.categories[index].detail;
                this.editorCategoryPrioritized = this.categories[index].prioritized;
                await this.$refs.editor.showModal('修改类别')
                this.validateInput(false)
                const request = {
                    adminCredential: credential,
                    categoryKey: this.categories[index].key,
                    categoryName: this.editorCategoryName,
                    categoryDetail: this.editorCategoryDetail,
                    prioritized: this.editorCategoryPrioritized,
                    operation: RequestClient.protoRoot.ModifyOperation.OP_MODIFY
                }
                await RequestClient.modifyCategory(request)
                this.categories[index].detail = this.editorCategoryDetail
                this.categories[index].name = this.editorCategoryName
                this.categories[index].prioritized = this.editorCategoryPrioritized
                this.showSuccess('操作成功')
            } catch (e) {
                if(e.reason === 'declined') return;
                console.error(e)
                this.showError('接口错误')
            }
        },
        async deleteCategory(index) {
            try {
                let credential = localStorage.getItem('credential')
                if(!credential) {
                    window.location.href = '/index.html'
                }
                const name = this.categories[index].name;
                await this.$refs.options.showModal(`是否删除类别${name}?`)
                const request = {
                    adminCredential: credential,
                    categoryKey: this.categories[index].key,
                    operation: RequestClient.protoRoot.ModifyOperation.OP_REMOVE
                }
                await RequestClient.modifyCategory(request)
                this.categories.splice(index, 1)
                this.showSuccess('操作成功')
            } catch (e) {
                if(e.reason === 'declined') return;
                this.showError('接口错误')
            }
        },
        async createCategory() {
            try {
                this.editorCategoryName = '';
                this.editorCategoryDetail = '';
                this.editorCategoryPrioritized = false;
                let credential = localStorage.getItem('credential')
                if(!credential) {
                    window.location.href = '/index.html'
                }
                await this.$refs.editor.showModal('创建一个类别')
                this.validateInput()
                const request = {
                    adminCredential: credential,
                    categoryKey: '',
                    categoryName: this.editorCategoryName,
                    categoryDetail: this.editorCategoryDetail,
                    prioritized: this.editorCategoryPrioritized,
                    operation: RequestClient.protoRoot.ModifyOperation.OP_ADD
                }
                await RequestClient.modifyCategory(request)
                // reload
                this.categories = []
                await this.loadAllCategories()
                this.showSuccess('操作成功')
            } catch (e) {
                if(e.status === 401) {
                    window.location.href = '/index.html'
                }
                if(e.reason === 'declined') return;
                console.error(e)
                this.showError('接口错误')
            }
        },
        async loadAllCategories() {
            try {
                const itemPerLoad = 20;
                const response = await RequestClient.getCategory(this.categories.length, itemPerLoad)
                response.records.forEach(
                    /**
                     * @param category {CategoryRecord}
                     */
                    category => {
                    this.categories.push({
                        name: category.categoryName,
                        key: category.categoryKey,
                        detail: category.detail,
                        src: RequestClient.makeResourceURL(category.bannerURI),
                        prioritized: category.prioritized
                    })
                })
                console.log(response)
                if(response.records.length === itemPerLoad) {
                    // load again
                    setTimeout(() => {
                        this.loadAllCategories()
                    }, 0)
                }
            } catch (e) {
                console.log(e)
                this.showError('接口错误')
            }
        },
        async toggleImageEditor(index) {
            const key = this.categories[index].key
            const result = await this.$refs.imageEditor.toggle(this.showSuccess, this.showError, 1, 1, 'category', key)
            if(result.state) {
                this.categories[index].src = result.src
            }
        }
    },
    mounted() {
        this.loadAllCategories();
    }
}