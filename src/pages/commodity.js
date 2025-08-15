import "bootstrap/dist/css/bootstrap.css"
import {RequestClient} from "../utils.js";
import toast from "../components/toast.vue";
import modal from "../components/modal.vue";
import editCommodity from "../components/editCommodity.vue";

export default {
    data() {
        return {
            keyword: '',
            commodities: [],
            loading: false,
            loadOffset: 0,
            currentPage: 0,
            loadFinished: false,
            pageItems: [], // the items seperated by page
            loadFunction: undefined, // load handler, bind to this
            stockThreshold: 10, // how much stock will reflect as low
            categories: [], // this store the category that commodity can join into
            categoryChecked: [] // this is the user selection in category editor
        }
    },
    components: {
        toast, modal, editCommodity
    },
    mounted() {
        this.loadCategories();
    },
    methods: {
        onEditItem(index) {
            const key = this.commodities[index].key
            const name = this.commodities[index].name

            // this.$router.push(`/editCommodity/${key}/${encodeURIComponent(name)}`)
            this.$refs.editor.toggle(key, name,
                (text)=>{
                this.$refs.toast.showToast({
                    text: text,
                    status: 'success',
                    duration: 1000
                })
                },(text)=>{
                    this.$refs.toast.showToast({
                        text: text,
                        status: 'error',
                        duration: 1000
                    })
                });
        },
        createCommodityOnClick() {
            this.commodities = [];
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
                const commodityKey = this.commodities[index].key;

                this.categoryChecked.fill(false)
                const key = this.commodities[index].key
                const categories = await RequestClient.getCommodityCategory(key)
                this.categories.forEach((c,i) => {
                    if(categories.categoryKeys.includes(c.key)) {
                        this.categoryChecked[i] = true;
                    }
                })
                const original = Array.from(this.categoryChecked);
                const modifications = []
                await this.$refs.categoryEditor.showModal('选择该商品的类别');
                console.log(this.categoryChecked);
                console.log(original);
                original.forEach((item,index) => {
                    if(item && !this.categoryChecked[index]){
                        // add
                        modifications.push({
                            categoryKey: this.categories[index].key,
                            operation: RequestClient.protoRoot.ModifyOperation.OP_REMOVE
                        })
                    }
                    if(!item && this.categoryChecked[index]){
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
                if(e.reason === 'declined') {
                    return;
                }
                if(e.status === 401) {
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
                if(response.records.length === itemPerLoad) {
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
            const key = this.commodities[index].key;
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
                this.commodities.splice(index, 1);
            } catch (error) {
                console.log(error)
                if(error.reason === 'declined') {
                    return;
                }
                if(error.status === 401) {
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
            if(this.currentPage + delta < 0) return;
            if(this.loadFinished) return;
            this.currentPage += delta;
            console.log(this.currentPage);
            if(this.currentPage >= this.pageItems.length) {
                this.pageItems.push([])
                // if already finished, do not load
                if(this.loadFinished) {
                    this.commodities = []
                    return;
                }
                await this.loadFunction(this.currentPage);
            }
            this.commodities = this.pageItems[this.currentPage];
        },
        resetLoading() {
            this.loadOffset = 0;
            this.commodities = [];
            this.pageItems = [[]];
            this.loadFinished = true;
            this.currentPage = 0;
        },
        async onSearchItems() {
            if(this.loading) return;
            this.resetLoading()
            if(this.keyword === '' || this.keyword.length > 100) {
                this.$refs.toast.showToast({
                    title: '提示', text: '关键词不可为空或大于100词',
                    status: 'warning',
                    duration: 700,
                })
                return;
            }
            this.loadFunction = this.loadItems.bind(this, RequestClient.searchItem.bind(RequestClient, this.keyword));
            await this.loadFunction(0)
            this.commodities = this.pageItems[0]
        },
        async onSearchMissingImage() {
            if(this.loading) return;
            this.resetLoading()
            this.loadFunction = this.loadItems.bind(this, RequestClient.searchMissingImage.bind(RequestClient));
            await this.loadFunction(0)
            this.commodities = this.pageItems[0]
        },
        async onSearchMissingStock() {
            const threshold = Math.floor(this.stockThreshold)
            if(threshold <= 0) {
                this.$refs.toast.showToast({
                    title: '库存阈值必须为正',
                    duration: 1000,
                    status: 'warning',
                })
                return;
            }
            if(this.loading) return;
            this.resetLoading()
            this.loadFunction = this.loadItems.bind(this, RequestClient.searchMissingStock.bind(RequestClient, threshold));
            await this.loadFunction(0)
            this.commodities = this.pageItems[0]
        },
        async loadItems(fun,index) {
            this.loading = true;
            this.$refs.toast.showToast({
                title: '提示', text: '检索中',
                status: 'success',
                duration: 700,
            })
            try {
                // try to search items
                const response =
                    await fun(this.loadOffset, 20)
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
                this.loadOffset += 20;
                if(!response.more) {
                    this.loadFinished = true;
                }
                if(response.more &&
                this.pageItems[index].length < 20) {
                    // try to fetch at least 20 items
                    setTimeout(()=>{
                        this.loadItems(fun, index);
                    },0)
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
        }
    }
}