import "bootstrap/dist/css/bootstrap.css"
import {RequestClient} from "../utils.js";
import toast from "../components/toast.vue";
import modal from "../components/modal.vue";
import editCommodity from "../components/editCommodity.vue";
import imageEditor from "../components/imageEditor.vue";

export default {
    data() {
        return {
            keyword: '',
            loading: false,
            loadOffset: 0,
            currentPage: 0,
            loadFinished: false,
            pageItems: [[]], // the items seperated by page
            loadFunction: undefined, // load handler, bind to this
            stockThreshold: 10, // how much stock will reflect as low
            categories: [], // this store the category that commodity can join into
            categoryChecked: [] // this is the user selection in category editor
        }
    },
    components: {
        toast, modal, editCommodity, imageEditor
    },
    mounted() {
        this.loadCategories();
    },
    methods: {
        onEditItem(index) {
            const key = this.pageItems[this.currentPage][index].key
            const name = this.pageItems[this.currentPage][index].name

            // this.$router.push(`/editCommodity/${key}/${encodeURIComponent(name)}`)
            this.$refs.editor.toggle(key, name,
                (text) => {
                    this.$refs.toast.showToast({
                        text: text,
                        status: 'success',
                        duration: 1000
                    })
                }, (text) => {
                    this.$refs.toast.showToast({
                        text: text,
                        status: 'error',
                        duration: 1000
                    })
                });
        },
        createCommodityOnClick() {
            this.loading = false;
            this.loadOffset = 0;
            this.$router.push('/createCommodity');
        },
        async toggleCategoryEditor(index) {
            try {
                const credential = localStorage.getItem('credential');
                if (!credential) {
                    window.location.href = '/index.html';
                }
                const commodityKey = this.pageItems[this.currentPage][index].key;

                this.categoryChecked.fill(false)
                const key = this.pageItems[this.currentPage][index].key
                const categories = await RequestClient.getCommodityCategory(key)
                this.categories.forEach((c, i) => {
                    if (categories.categoryKeys.includes(c.key)) {
                        this.categoryChecked[i] = true;
                    }
                })
                const original = Array.from(this.categoryChecked);
                const modifications = []
                await this.$refs.categoryEditor.showModal('选择该商品的类别');
                console.log(this.categoryChecked);
                console.log(original);
                original.forEach((item, index) => {
                    if (item && !this.categoryChecked[index]) {
                        // add
                        modifications.push({
                            categoryKey: this.categories[index].key,
                            operation: RequestClient.protoRoot.ModifyOperation.OP_REMOVE
                        })
                    }
                    if (!item && this.categoryChecked[index]) {
                        // remove
                        modifications.push({
                            categoryKey: this.categories[index].key,
                            operation: RequestClient.protoRoot.ModifyOperation.OP_ADD
                        })
                    }
                })
                console.log(modifications, credential, commodityKey)

                await RequestClient.modifyCommodityCategory(credential, commodityKey, modifications)
                this.$refs.toast.showToast({
                    text: "操作成功",
                    status: 'success',
                    duration: 1000
                })
            } catch (e) {
                if (e.reason === 'declined') {
                    return;
                }
                if (e.status === 401) {
                    window.location.href = '/index.html'
                }
            }
        },
        async loadCategories() {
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
                        this.categoryChecked.push(false)
                    })

                console.log(response)
                if (response.records.length === itemPerLoad) {
                    // load again
                    setTimeout(() => {
                        this.loadCategories()
                    }, 0)
                }
            } catch (e) {
                console.log(e)
                this.showError('接口错误')
            }
        },
        async onRemoveItem(index) {
            const credential = localStorage.getItem('credential');
            const key = this.pageItems[this.currentPage][index].key;
            if (!credential) {
                window.location.href = '/index.html';
            }

            try {
                await this.$refs.modal.showModal("是否删除该商品");
                await RequestClient.removeCommodity(credential, key)
                this.$refs.toast.showToast({
                    title: '提示', text: '操作成功',
                    status: 'success',
                    duration: 700,
                })
                this.pageItems[this.currentPage].splice(index, 1);
            } catch (error) {
                console.log(error)
                if (error.reason === 'declined') {
                    return;
                }
                if (error.status === 401) {
                    // login expired
                    window.location.href = '/index.html';
                }
                this.$refs.toast.showToast({
                    title: '提示', text: '接口错误，请稍候',
                    status: 'warning',
                    duration: 700,
                })
            }
        },
        async onPageChange(delta) {
            if (delta > 0) {
                if (this.loadFinished && this.currentPage === this.pageItems.length - 1) return
                if (this.currentPage === this.pageItems.length - 1) {
                    this.pageItems.push([])
                    await this.loadFunction(this.currentPage + 1);
                }
                this.currentPage += delta;
            } else {
                if (this.currentPage === 0) return
                this.currentPage += delta;
            }
        },
        resetLoading() {
            this.loadOffset = 0;
            this.pageItems = [[]];
            this.loadFinished = false;
            this.currentPage = 0;
        },
        async onSearchItems() {
            if (this.loading) return;
            this.resetLoading()
            if (this.keyword === '' || this.keyword.length > 100) {
                this.$refs.toast.showToast({
                    title: '提示', text: '关键词不可为空或大于100词',
                    status: 'warning',
                    duration: 700,
                })
                return;
            }
            this.loadFunction = this.loadItems.bind(this, RequestClient.searchItem.bind(RequestClient, this.keyword));
            await this.loadFunction(0)
        },
        async onSearchMissingImage() {
            if (this.loading) return;
            this.resetLoading()
            this.loadFunction = this.loadItems.bind(this, RequestClient.searchMissingImage.bind(RequestClient));
            await this.loadFunction(0)
        },
        async onSearchMissingStock() {
            const threshold = Math.floor(this.stockThreshold)
            if (threshold <= 0) {
                this.$refs.toast.showToast({
                    title: '库存阈值必须为正',
                    duration: 1000,
                    status: 'warning',
                })
                return;
            }
            if (this.loading) return;
            this.resetLoading()
            this.loadFunction = this.loadItems.bind(this, RequestClient.searchMissingStock.bind(RequestClient, threshold));
            await this.loadFunction(0)
        },
        async loadItems(fun, index) {
            this.loading = true;
            this.$refs.toast.showToast({
                title: '提示', text: '检索中',
                status: 'success',
                duration: 700,
            })
            try {
                const itemsPerLoad = 20;
                let itemLoaded = 0;
                while (itemLoaded < 20) {
                    // try to search items
                    const response =
                        await fun(this.loadOffset, itemsPerLoad)
                    this.loading = false;

                    response.digests.forEach(
                        /**
                         * @param item {CommodityDigestInfo}
                         */
                        item => {
                            this.pageItems[index].push({
                                name: item.commodityName,
                                key: item.commodityKey,
                                brief: RequestClient.makeResourceURL(item.briefURI),
                                detail: RequestClient.makeResourceURL(item.bannerURI)
                            });
                        })
                    this.loadOffset += itemsPerLoad;
                    itemLoaded += response.digests.length;
                    if (!response.more) {
                        this.loadFinished = true;
                        break;
                    }
                }
            } catch (e) {
                console.error(e);
                this.$refs.toast.showToast({
                    title: '接口错误',
                    duration: 1000,
                    status: 'warning',
                })
            }
            this.loading = false;
        },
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
        async toggleImageEditor(index) {
            const status = await this.$refs.imageEditor.toggle(this.showSuccess,
                this.showError, 1, 1,
                "commodity",
                this.pageItems[this.currentPage][index].key);
            if(status.state) {
                // reload image if succeeded
                this.pageItems[this.currentPage][index].detail = status.src;
                this.pageItems[this.currentPage][index].brief = status.src;
            }
        }
    }
}