import "protobufjs/dist/protobuf.min.js"
import $root from "./bundle.js";


export let DecimalUtils = {
    fill: function (d) {
        return {
            scale: typeof d.scale === 'number' ? d.scale : 0,
            unscale: typeof d.unscale === 'number' ? d.unscale : 0,
        }
    },
    decimalToString: function (decimal) {
        // the purpose of this is for display only
        const d = this.fill(decimal);
        let unscale;
        if (d.unscale < 10) {
            unscale = '0' + d.unscale;
        } else {
            unscale = d.unscale;
        }
        return `${d.scale}.${unscale}`;
    },
    /**
     * return true if v1 < v2
     * @param v1 the first operator
     * @param v2 the second operator
     */
    compare: function (v1, v2) {
        if (v1.scale !== v2.scale) {
            return v1.scale < v2.scale;
        } else {
            return v1.unscale < v2.unscale;
        }
    },
    /**
     * plus two decimal and return the result decimal
     * @param v1 first operator
     * @param v2 second operator
     */
    plus: function (v1, v2) {
        const d1 = this.fill(v1);
        const d2 = this.fill(v2);
        let result = {
            scale: d1.scale + d2.scale,
            unscale: d1.unscale + d2.unscale,
        };
        if (result.unscale >= 100) {
            const m = Math.floor(result.unscale / 100);
            result.unscale -= m * 100;
            result.scale += m;
        }
        return result;
    },
    /**
     * minus the first decimal by second decimal
     * @param v1 the first decimal
     * @param v2 the second decimal
     */
    minus: function (v1, v2) {
        const d1 = this.fill(v1);
        const d2 = this.fill(v2);
        if (this.compare(d1, d2)) throw Error("first operator must be greater in minus")
        let result = {
            scale: d1.scale - d2.scale,
            unscale: d1.unscale - d2.unscale,
        }
        if (result.unscale < 0) {
            let m = Math.floor(result.unscale / 100);
            result.scale += m;
            result.unscale -= m * 100;
        }
        return result;
    },
    /**
     * multiply v1 by integer
     * @param v1 first operator
     * @param i2 second operator
     */
    multiply: function (v1, i2) {
        const d1 = this.fill(v1);
        d1.scale *= i2;
        d1.unscale *= i2;
        if(d1.unscale > 100) {
            const m = Math.floor(d1.unscale / 100);
            d1.scale += m;
            d1.unscale -= m * 100;
        }
        return d1;
    },
    /**
     * parse decimal value from string
     * @param str {String} string literal
     * @return {{scale: number, unscale: number}}
     */
    fromString: function (str) {
        let arr = str.split('.')
        switch(arr.length) {
            case 1:
                // this is an integer
                const value = {
                    scale: parseInt(arr[0]),
                    unscale: 0
                }
                if(isNaN(value.scale) || value.scale < 0) {
                    throw "无效数字"
                }
                return value;
            case 2:
                const d = {
                    scale: parseInt(arr[0]),
                    unscale: parseInt(arr[1]),
                }
                if(isNaN(d.scale) || isNaN(d.unscale) || d.scale < 0 ||
                d.unscale >= 100 || d.unscale < 0) {
                    throw "无效数字"
                }
                return d;
            default: throw "无效数字"
        }
    }
};

export const RequestClient = (function() {

    /**
     * parse a Uint8Array into a ArrayBuffer
     * @param arr {Uint8Array} the uint8 array
     * @returns {ArrayBuffer} array buffer
     */
    const toArrayBuffer = function(arr) {
        return arr.buffer.slice(arr.byteOffset, arr.byteOffset + arr.byteLength);
    }

    const protoRoot = this;

    return {
        protoRoot: protoRoot,
        backend: 'http://192.168.0.16/',
        version: 'v1',
        makeURL: function(uri) {
            return `${this.backend}${this.version}${uri}`;
        },
        makeResourceURL: function(uri) {
            return `${this.backend}static${uri}`;
        },
        fetchMessage: function(uri, method, parser, parameter) {
            return new Promise((resolve, reject)=> {
                fetch(this.makeURL(uri), {
                    method: method,
                    headers: {
                        'Accept': 'application/x-protobuf',
                        'Content-Type': 'application/x-protobuf'
                    },
                    body: parameter
                }).then(async response => {
                    if(response.status !== 200) {
                        reject(response)
                    }
                    if(typeof parser === 'function') {
                        // valid type parser, then parse message
                        resolve(parser(new Uint8Array(await response.arrayBuffer())))
                    } else {
                        resolve(response)
                    }
                }).catch(err=>{
                    reject(err);
                })
            })
        },
        /**
         * login using username and password
         * @param username username
         * @param password password
         * @returns {Promise<AdminLoginResponse>}
         */
        login(username, password) {
            const msg = this.protoRoot.AdminLoginRequest.encode({
                account: username,
                password: password,
            }).finish()
            return this.fetchMessage(
                '/admin/credential',
                "POST",
                protoRoot.AdminLoginResponse.decode,
                toArrayBuffer(msg)
            )
        },
        /**
         * search items based on keyword
         * @param keyword the keyword to search
         * @param offset the offset from the beginning of the table
         * @param amount the amount to fetch
         * @return {Promise<CommodityDigestWithStateResponse>}
         */
        searchItem(keyword, offset, amount) {
            return this.fetchMessage(
                `/commodities/digests/${encodeURIComponent(keyword)}/offset/${offset}/amount/${amount}`,
                "GET",
                protoRoot.CommodityDigestWithStateResponse.decode,
            )
        },
        /**
         * create a commodity on the server
         * @param credential the credential string
         * @param name the name of the commodity
         * @param producer the producer of the commodity
         * @param detail detail of the commodity
         * @returns {Promise<CommodityCreateResponse>}
         */
        createCommodity(credential, name, producer, detail) {
            const msg = this.protoRoot.CommodityCreateRequest.encode({
                credential: credential,
                commodityName: name,
                producer: producer,
                detail: detail
            }).finish()
            return this.fetchMessage(
                `/commodities/record`,
                "PUT",
                protoRoot.CommodityCreateResponse.decode,
                toArrayBuffer(msg)
            )
        },
        /**
         * remove a commodity
         * @param credential
         * @param key
         * @return {Promise<Response>}
         */
        removeCommodity(credential, key) {
            const msg = this.protoRoot.AdminResourceRemoveRequest.encode({
                credential: credential,
                resourceKey: key
            }).finish()
            return this.fetchMessage(
                '/commodities/record',
                "DELETE",
                undefined,
                toArrayBuffer(msg)
            )
        },
        /**
         * load commodity detail
         * @param key key to commodity
         * @returns {Promise<CommoditySpecDigestResponse>}
         */
        getCommodityDetail(key) {
            return this.fetchMessage(
                `/commodities/specs/digest/${key}`,
                "GET",
                protoRoot.CommoditySpecDigestResponse.decode,
            )
        },
        /**
         * try to modify the commodities
         * @param credential credential of admin
         * @param commodityKey commodity key
         * @param modifications what to modify
         * @returns {Promise<Response>}
         */
        modifyCommoditySpecs(credential, commodityKey, modifications) {
            const msg = this.protoRoot.CommoditySpecModifyRequest.encode({
                credential: credential,
                commodityKey: commodityKey,
                specs: modifications,
            }).finish()
            return this.fetchMessage(
                '/commodities/specs/record',
                'PATCH',
                undefined,
                toArrayBuffer(msg)
            )
        },
        /**
         * get category detail
         * @param offset
         * @param amount
         * @returns {Promise<CategoryRecordResponse>}
         */
        getCategory(offset, amount) {
            return this.fetchMessage(
                `/categories/records/offset/${offset}/amount/${amount}`,
                "GET",
                protoRoot.CategoryRecordResponse.decode,
            )
        },
        modifyCategory(modification) {
            const msg = protoRoot.CategoryModifyRequest.encode(modification).finish()
            return this.fetchMessage(
                '/categories/records',
                'PATCH',
                undefined,
                toArrayBuffer(msg),
            )
        },
        /**
         *
         * @param offset
         * @param amount
         * @returns {Promise<CommodityDigestWithStateResponse>}
         */
        searchMissingImage(offset, amount) {
            return this.fetchMessage(
                `/commodities/digests/noimage/offset/${offset}/amount/${amount}`,
                "GET",
                protoRoot.CommodityDigestWithStateResponse.decode,
            )
        },
        /**
         *
         * @param threshold
         * @param offset
         * @param amount
         * @returns {Promise<CommodityDigestWithStateResponse>}
         */
        searchMissingStock(threshold, offset, amount) {
            return this.fetchMessage(
                `/commodities/digests/nostock/threshold/${threshold}/offset/${offset}/amount/${amount}`,
                "GET",
                protoRoot.CommodityDigestWithStateResponse.decode,
            )
        },
        /**
         *
         * @param key
         * @returns {Promise<CommodityCategoryResponse>}
         */
        getCommodityCategory(key) {
            return this.fetchMessage(
                `/commodities/${key}/categories`,
                "GET",
                protoRoot.CommodityCategoryResponse.decode,
            )
        },
        /**
         *
         * @param credential
         * @param commodityKey
         * @param modifications
         * @returns {Promise<Response>}
         */
        modifyCommodityCategory(credential, commodityKey, modifications) {
            const msg = protoRoot.CommodityCategoryModifyRequest.encode({
                credential: credential,
                commodityKey: commodityKey,
                modifications: modifications,
            }).finish()
            return this.fetchMessage(
                '/commodities/categories',
                "PATCH",
                undefined,
                toArrayBuffer(msg)
            )
        },
        /**
         *
         * @param offset
         * @param amount
         * @returns {Promise<PromotionBriefResponse>}
         */
        getPromotions(offset, amount) {
            return this.fetchMessage(
                `/promotions/records/offset/${offset}/amount/${amount}`,
                "GET",
                protoRoot.PromotionBriefResponse.decode,
            )
        },
        modifyPromotion(request) {
            const msg = protoRoot.PromotionModifyRequest.encode(request).finish()
            return this.fetchMessage(
                '/promotions/records',
                "PATCH",
                undefined,
                toArrayBuffer(msg),
            )
        },
        /**
         *
         * @param offset
         * @param key
         * @param amount
         * @returns {Promise<PromotionSpecResponse>}
         */
        getPromotionSpecs(key, offset, amount) {
            return this.fetchMessage(
                `/promotions/${key}/specs/offset/${offset}/amount/${amount}`,
                "GET",
                protoRoot.PromotionSpecResponse.decode
            )
        },
        /**
         *
         * @param keyword
         * @param offset
         * @param amount
         * @returns {Promise<CommodityDetailRecordResponse>}
         */
        searchDetailRecords(keyword, offset, amount) {
            return this.fetchMessage(
                `/commodities/records/${encodeURIComponent(keyword)}/offset/${offset}/amount/${amount}`,
                "GET",
                protoRoot.CommodityDetailRecordResponse.decode,
            )
        },
        /**
         *
         * @param request {Object}
         * @returns {Promise<Response>}
         */
        modifyPromotionCommodities(request) {
            const msg = protoRoot.CommodityPromotionModifyRequest.encode(request).finish()
            return this.fetchMessage(
                '/promotions/commodities',
                "PATCH",
                undefined,
                toArrayBuffer(msg),
            )
        },
        /**
         *
         * @param startTime
         * @param endTime
         * @returns {Promise<OrderRecordResponse>}
         */
        getOrders(startTime, endTime) {
            return this.fetchMessage(
                `/orders/start/${startTime}/end/${endTime}`,
                "GET",
                protoRoot.OrderRecordResponse.decode,
            )
        },
        /**
         *
         * @param key
         * @returns {Promise<OrderDetailRecordResponse>}
         */
        getOrderDetail(key) {
            return this.fetchMessage(
                `/orders/records/${key}/detail`,
                "GET",
                protoRoot.OrderDetailRecordResponse.decode,
            )
        },
        /**
         *
         * @param detail
         * @returns {Promise<UserCreateResponse>}
         */
        allocateUser(detail) {
            const msg = protoRoot.UserCreateRequest.encode({
                detail: detail
            }).finish()
            return this.fetchMessage(
                `/users/records`,
                "PUT",
                protoRoot.UserCreateResponse.decode,
                toArrayBuffer(msg)
            )
        },
        /**
         *
         * @param keyword
         * @param offset
         * @param amount
         * @returns {Promise<UserRecordResponse>}
         */
        searchUsers(keyword, offset, amount) {
            return this.fetchMessage(
                `/users/keyword/${keyword}/offset/${offset}/amount/${amount}`,
                "GET",
                protoRoot.UserRecordResponse.decode,
            )
        },
        /**
         *
         * @param userID
         * @returns {Promise<Response>}
         */
        removeUser(userID) {
            return this.fetchMessage(
                `/users/records/${userID}`,
                "DELETE",
                undefined
            )
        },
        /**
         *
         * @param type {string} the type
         * @param key {string} the key
         * @param ext {string} the extension
         * @param arr {ArrayBuffer} the resource data
         * @returns {Promise<unknown>}
         */
        uploadResource(type, key, ext, arr) {
            const msg = protoRoot.ResourceUploadRequest.encode({
                extension: ext,
                resourceKey: key,
                resource: new Uint8Array(arr)
            }).finish()
            return this.fetchMessage(
                `/resource/${type}`,
                "PATCH",
                undefined,
                toArrayBuffer(msg),
            )
        }
    };

}.bind($root))();