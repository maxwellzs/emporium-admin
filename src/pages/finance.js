import toast from "../components/toast.vue";
import {DecimalUtils, RequestClient} from "../utils.js";

export default {
    data() {
        return {
            orders: [[],[],[],[]],
            selection: 0,
            inputStart: '',
            inputEnd: '',
            category: 0,
            details: [],
            currentAddress: '',
            detailDisplay: false,
            userNickname: '',
            userDetail: ''
        }
    },
    components: {
        toast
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
        startSearch(custom) {
            if(custom) {
                if(this.inputStart.length === 0 ||
                this.inputEnd.length === 0) {
                    this.showError('输入日期不可为空')
                    return
                }
                const startDate = new Date(this.inputStart)
                const endYear = this.inputEnd.split('-')[0]
                const endMonth = this.inputEnd.split('-')[1]
                const endDate = new Date(parseInt(endYear), parseInt(endMonth), 0)
                if(startDate >= endDate) {
                    this.showError("起始日期不可晚于终止日期")
                }
                const timestampStart = startDate.getTime()
                const timestampEnd = endDate.getTime()
                this.loadItems(timestampStart, timestampEnd)
            } else {
                const now = new Date()
                const nowDate = new Date(now.getFullYear(), now.getMonth() + 1, 0)
                let endDate;
                switch(this.selection) {
                    case 0: endDate = new Date(now.getFullYear(), now.getMonth(), 1); break;
                    case 1: endDate = new Date(now.getFullYear(), now.getMonth() - 2, 1); break;
                    case 2: endDate = new Date(now.getFullYear(), now.getMonth() - 11, 1); break;
                    case 3: endDate = new Date(1970); break;
                }
                this.loadItems(endDate.getTime(), nowDate.getTime())
            }
        },
        async loadItems(startTime, endTime) {
            try {
                const response = await RequestClient.getOrders(startTime, endTime)
                response.records.forEach(
                    /**
                     * @param item {OrderRecord}
                     */
                    item => {
                        let stateText;
                        let categoryIndex;
                        switch(item.state) {
                            case RequestClient.protoRoot.OrderState.PENDING:
                                categoryIndex = 1;
                                stateText = '待支付'
                                break;
                            case RequestClient.protoRoot.OrderState.CANCELLED:
                                stateText = '已取消'
                                break;
                            case RequestClient.protoRoot.OrderState.COMPLETED:
                                categoryIndex = 2;
                                stateText = '待收货'
                                break;
                            case RequestClient.protoRoot.OrderState.RECEIVED:
                                categoryIndex = 3;
                                stateText = '已收货'
                                break;
                        }
                        const i = {
                            key: item.orderKey,
                            state: stateText,
                            price: DecimalUtils.decimalToString(item.totalPrice),
                            benefit: DecimalUtils.decimalToString(item.totalBenefit),
                            address: item.address
                        }
                        this.orders[0].push(i)
                        if(categoryIndex) {
                            this.orders[categoryIndex].push(i)
                        }
                    })
            } catch (e) {
                console.log(e)
                this.showError('接口错误')
            }
        },
        async toggleDetail(index) {
            this.currentAddress = this.orders[this.category][index].address;
            this.details = [];
            this.detailDisplay = true;
            const key = this.orders[this.category][index].key;
            try {
                const response = await RequestClient.getOrderDetail(key)
                this.userNickname = response.nickName;
                this.userDetail = response.userDetail;
                console.log(response)
                response.records.forEach(
                    /**
                     * @param record {OrderDetailRecord}
                     */
                    record => {
                        this.details.push({
                            commodityName: record.commodityName,
                            specName: record.specName,
                            amount: record.amount,
                            actualPrice: DecimalUtils.decimalToString(record.actualPrice),
                            benefit: DecimalUtils.decimalToString(record.benefit)
                        })
                    }
                )
            } catch (e) {
                console.log(e)
                this.showError('接口错误')
            }
        }
    }
}