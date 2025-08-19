/*eslint-disable block-scoped-var, id-length, no-control-regex, no-magic-numbers, no-prototype-builtins, no-redeclare, no-shadow, no-var, sort-vars*/
"use strict";

import $protobuf from 'protobufjs/dist/protobuf.min.js'

// Common aliases
var $Reader = $protobuf.Reader, $Writer = $protobuf.Writer, $util = $protobuf.util;

// Exported root namespace
var $root = $protobuf.roots["default"] || ($protobuf.roots["default"] = {});

$root.CategoryBriefInfo = (function() {

    /**
     * Properties of a CategoryBriefInfo.
     * @exports ICategoryBriefInfo
     * @interface ICategoryBriefInfo
     * @property {string|null} [categoryKey] CategoryBriefInfo categoryKey
     * @property {string|null} [categoryName] CategoryBriefInfo categoryName
     * @property {string|null} [bannerURI] CategoryBriefInfo bannerURI
     */

    /**
     * Constructs a new CategoryBriefInfo.
     * @exports CategoryBriefInfo
     * @classdesc brief information of category
     * @implements ICategoryBriefInfo
     * @constructor
     * @param {ICategoryBriefInfo=} [properties] Properties to set
     */
    function CategoryBriefInfo(properties) {
        if (properties)
            for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                if (properties[keys[i]] != null)
                    this[keys[i]] = properties[keys[i]];
    }

    /**
     * CategoryBriefInfo categoryKey.
     * @member {string} categoryKey
     * @memberof CategoryBriefInfo
     * @instance
     */
    CategoryBriefInfo.prototype.categoryKey = "";

    /**
     * CategoryBriefInfo categoryName.
     * @member {string} categoryName
     * @memberof CategoryBriefInfo
     * @instance
     */
    CategoryBriefInfo.prototype.categoryName = "";

    /**
     * CategoryBriefInfo bannerURI.
     * @member {string} bannerURI
     * @memberof CategoryBriefInfo
     * @instance
     */
    CategoryBriefInfo.prototype.bannerURI = "";

    /**
     * Creates a new CategoryBriefInfo instance using the specified properties.
     * @function create
     * @memberof CategoryBriefInfo
     * @static
     * @param {ICategoryBriefInfo=} [properties] Properties to set
     * @returns {CategoryBriefInfo} CategoryBriefInfo instance
     */
    CategoryBriefInfo.create = function create(properties) {
        return new CategoryBriefInfo(properties);
    };

    /**
     * Encodes the specified CategoryBriefInfo message. Does not implicitly {@link CategoryBriefInfo.verify|verify} messages.
     * @function encode
     * @memberof CategoryBriefInfo
     * @static
     * @param {ICategoryBriefInfo} message CategoryBriefInfo message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    CategoryBriefInfo.encode = function encode(message, writer) {
        if (!writer)
            writer = $Writer.create();
        if (message.categoryKey != null && Object.hasOwnProperty.call(message, "categoryKey"))
            writer.uint32(/* id 1, wireType 2 =*/10).string(message.categoryKey);
        if (message.categoryName != null && Object.hasOwnProperty.call(message, "categoryName"))
            writer.uint32(/* id 2, wireType 2 =*/18).string(message.categoryName);
        if (message.bannerURI != null && Object.hasOwnProperty.call(message, "bannerURI"))
            writer.uint32(/* id 3, wireType 2 =*/26).string(message.bannerURI);
        return writer;
    };

    /**
     * Encodes the specified CategoryBriefInfo message, length delimited. Does not implicitly {@link CategoryBriefInfo.verify|verify} messages.
     * @function encodeDelimited
     * @memberof CategoryBriefInfo
     * @static
     * @param {ICategoryBriefInfo} message CategoryBriefInfo message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    CategoryBriefInfo.encodeDelimited = function encodeDelimited(message, writer) {
        return this.encode(message, writer).ldelim();
    };

    /**
     * Decodes a CategoryBriefInfo message from the specified reader or buffer.
     * @function decode
     * @memberof CategoryBriefInfo
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @param {number} [length] Message length if known beforehand
     * @returns {CategoryBriefInfo} CategoryBriefInfo
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    CategoryBriefInfo.decode = function decode(reader, length, error) {
        if (!(reader instanceof $Reader))
            reader = $Reader.create(reader);
        var end = length === undefined ? reader.len : reader.pos + length, message = new $root.CategoryBriefInfo();
        while (reader.pos < end) {
            var tag = reader.uint32();
            if (tag === error)
                break;
            switch (tag >>> 3) {
            case 1: {
                    message.categoryKey = reader.string();
                    break;
                }
            case 2: {
                    message.categoryName = reader.string();
                    break;
                }
            case 3: {
                    message.bannerURI = reader.string();
                    break;
                }
            default:
                reader.skipType(tag & 7);
                break;
            }
        }
        return message;
    };

    /**
     * Decodes a CategoryBriefInfo message from the specified reader or buffer, length delimited.
     * @function decodeDelimited
     * @memberof CategoryBriefInfo
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @returns {CategoryBriefInfo} CategoryBriefInfo
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    CategoryBriefInfo.decodeDelimited = function decodeDelimited(reader) {
        if (!(reader instanceof $Reader))
            reader = new $Reader(reader);
        return this.decode(reader, reader.uint32());
    };

    /**
     * Verifies a CategoryBriefInfo message.
     * @function verify
     * @memberof CategoryBriefInfo
     * @static
     * @param {Object.<string,*>} message Plain object to verify
     * @returns {string|null} `null` if valid, otherwise the reason why it is not
     */
    CategoryBriefInfo.verify = function verify(message) {
        if (typeof message !== "object" || message === null)
            return "object expected";
        if (message.categoryKey != null && message.hasOwnProperty("categoryKey"))
            if (!$util.isString(message.categoryKey))
                return "categoryKey: string expected";
        if (message.categoryName != null && message.hasOwnProperty("categoryName"))
            if (!$util.isString(message.categoryName))
                return "categoryName: string expected";
        if (message.bannerURI != null && message.hasOwnProperty("bannerURI"))
            if (!$util.isString(message.bannerURI))
                return "bannerURI: string expected";
        return null;
    };

    /**
     * Creates a CategoryBriefInfo message from a plain object. Also converts values to their respective internal types.
     * @function fromObject
     * @memberof CategoryBriefInfo
     * @static
     * @param {Object.<string,*>} object Plain object
     * @returns {CategoryBriefInfo} CategoryBriefInfo
     */
    CategoryBriefInfo.fromObject = function fromObject(object) {
        if (object instanceof $root.CategoryBriefInfo)
            return object;
        var message = new $root.CategoryBriefInfo();
        if (object.categoryKey != null)
            message.categoryKey = String(object.categoryKey);
        if (object.categoryName != null)
            message.categoryName = String(object.categoryName);
        if (object.bannerURI != null)
            message.bannerURI = String(object.bannerURI);
        return message;
    };

    /**
     * Creates a plain object from a CategoryBriefInfo message. Also converts values to other types if specified.
     * @function toObject
     * @memberof CategoryBriefInfo
     * @static
     * @param {CategoryBriefInfo} message CategoryBriefInfo
     * @param {$protobuf.IConversionOptions} [options] Conversion options
     * @returns {Object.<string,*>} Plain object
     */
    CategoryBriefInfo.toObject = function toObject(message, options) {
        if (!options)
            options = {};
        var object = {};
        if (options.defaults) {
            object.categoryKey = "";
            object.categoryName = "";
            object.bannerURI = "";
        }
        if (message.categoryKey != null && message.hasOwnProperty("categoryKey"))
            object.categoryKey = message.categoryKey;
        if (message.categoryName != null && message.hasOwnProperty("categoryName"))
            object.categoryName = message.categoryName;
        if (message.bannerURI != null && message.hasOwnProperty("bannerURI"))
            object.bannerURI = message.bannerURI;
        return object;
    };

    /**
     * Converts this CategoryBriefInfo to JSON.
     * @function toJSON
     * @memberof CategoryBriefInfo
     * @instance
     * @returns {Object.<string,*>} JSON object
     */
    CategoryBriefInfo.prototype.toJSON = function toJSON() {
        return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
    };

    /**
     * Gets the default type url for CategoryBriefInfo
     * @function getTypeUrl
     * @memberof CategoryBriefInfo
     * @static
     * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
     * @returns {string} The default type url
     */
    CategoryBriefInfo.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
        if (typeUrlPrefix === undefined) {
            typeUrlPrefix = "type.googleapis.com";
        }
        return typeUrlPrefix + "/CategoryBriefInfo";
    };

    return CategoryBriefInfo;
})();

$root.CategoryBriefResponse = (function() {

    /**
     * Properties of a CategoryBriefResponse.
     * @exports ICategoryBriefResponse
     * @interface ICategoryBriefResponse
     * @property {Array.<ICategoryBriefInfo>|null} [categories] CategoryBriefResponse categories
     */

    /**
     * Constructs a new CategoryBriefResponse.
     * @exports CategoryBriefResponse
     * @classdesc Represents a CategoryBriefResponse.
     * @implements ICategoryBriefResponse
     * @constructor
     * @param {ICategoryBriefResponse=} [properties] Properties to set
     */
    function CategoryBriefResponse(properties) {
        this.categories = [];
        if (properties)
            for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                if (properties[keys[i]] != null)
                    this[keys[i]] = properties[keys[i]];
    }

    /**
     * CategoryBriefResponse categories.
     * @member {Array.<ICategoryBriefInfo>} categories
     * @memberof CategoryBriefResponse
     * @instance
     */
    CategoryBriefResponse.prototype.categories = $util.emptyArray;

    /**
     * Creates a new CategoryBriefResponse instance using the specified properties.
     * @function create
     * @memberof CategoryBriefResponse
     * @static
     * @param {ICategoryBriefResponse=} [properties] Properties to set
     * @returns {CategoryBriefResponse} CategoryBriefResponse instance
     */
    CategoryBriefResponse.create = function create(properties) {
        return new CategoryBriefResponse(properties);
    };

    /**
     * Encodes the specified CategoryBriefResponse message. Does not implicitly {@link CategoryBriefResponse.verify|verify} messages.
     * @function encode
     * @memberof CategoryBriefResponse
     * @static
     * @param {ICategoryBriefResponse} message CategoryBriefResponse message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    CategoryBriefResponse.encode = function encode(message, writer) {
        if (!writer)
            writer = $Writer.create();
        if (message.categories != null && message.categories.length)
            for (var i = 0; i < message.categories.length; ++i)
                $root.CategoryBriefInfo.encode(message.categories[i], writer.uint32(/* id 1, wireType 2 =*/10).fork()).ldelim();
        return writer;
    };

    /**
     * Encodes the specified CategoryBriefResponse message, length delimited. Does not implicitly {@link CategoryBriefResponse.verify|verify} messages.
     * @function encodeDelimited
     * @memberof CategoryBriefResponse
     * @static
     * @param {ICategoryBriefResponse} message CategoryBriefResponse message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    CategoryBriefResponse.encodeDelimited = function encodeDelimited(message, writer) {
        return this.encode(message, writer).ldelim();
    };

    /**
     * Decodes a CategoryBriefResponse message from the specified reader or buffer.
     * @function decode
     * @memberof CategoryBriefResponse
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @param {number} [length] Message length if known beforehand
     * @returns {CategoryBriefResponse} CategoryBriefResponse
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    CategoryBriefResponse.decode = function decode(reader, length, error) {
        if (!(reader instanceof $Reader))
            reader = $Reader.create(reader);
        var end = length === undefined ? reader.len : reader.pos + length, message = new $root.CategoryBriefResponse();
        while (reader.pos < end) {
            var tag = reader.uint32();
            if (tag === error)
                break;
            switch (tag >>> 3) {
            case 1: {
                    if (!(message.categories && message.categories.length))
                        message.categories = [];
                    message.categories.push($root.CategoryBriefInfo.decode(reader, reader.uint32()));
                    break;
                }
            default:
                reader.skipType(tag & 7);
                break;
            }
        }
        return message;
    };

    /**
     * Decodes a CategoryBriefResponse message from the specified reader or buffer, length delimited.
     * @function decodeDelimited
     * @memberof CategoryBriefResponse
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @returns {CategoryBriefResponse} CategoryBriefResponse
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    CategoryBriefResponse.decodeDelimited = function decodeDelimited(reader) {
        if (!(reader instanceof $Reader))
            reader = new $Reader(reader);
        return this.decode(reader, reader.uint32());
    };

    /**
     * Verifies a CategoryBriefResponse message.
     * @function verify
     * @memberof CategoryBriefResponse
     * @static
     * @param {Object.<string,*>} message Plain object to verify
     * @returns {string|null} `null` if valid, otherwise the reason why it is not
     */
    CategoryBriefResponse.verify = function verify(message) {
        if (typeof message !== "object" || message === null)
            return "object expected";
        if (message.categories != null && message.hasOwnProperty("categories")) {
            if (!Array.isArray(message.categories))
                return "categories: array expected";
            for (var i = 0; i < message.categories.length; ++i) {
                var error = $root.CategoryBriefInfo.verify(message.categories[i]);
                if (error)
                    return "categories." + error;
            }
        }
        return null;
    };

    /**
     * Creates a CategoryBriefResponse message from a plain object. Also converts values to their respective internal types.
     * @function fromObject
     * @memberof CategoryBriefResponse
     * @static
     * @param {Object.<string,*>} object Plain object
     * @returns {CategoryBriefResponse} CategoryBriefResponse
     */
    CategoryBriefResponse.fromObject = function fromObject(object) {
        if (object instanceof $root.CategoryBriefResponse)
            return object;
        var message = new $root.CategoryBriefResponse();
        if (object.categories) {
            if (!Array.isArray(object.categories))
                throw TypeError(".CategoryBriefResponse.categories: array expected");
            message.categories = [];
            for (var i = 0; i < object.categories.length; ++i) {
                if (typeof object.categories[i] !== "object")
                    throw TypeError(".CategoryBriefResponse.categories: object expected");
                message.categories[i] = $root.CategoryBriefInfo.fromObject(object.categories[i]);
            }
        }
        return message;
    };

    /**
     * Creates a plain object from a CategoryBriefResponse message. Also converts values to other types if specified.
     * @function toObject
     * @memberof CategoryBriefResponse
     * @static
     * @param {CategoryBriefResponse} message CategoryBriefResponse
     * @param {$protobuf.IConversionOptions} [options] Conversion options
     * @returns {Object.<string,*>} Plain object
     */
    CategoryBriefResponse.toObject = function toObject(message, options) {
        if (!options)
            options = {};
        var object = {};
        if (options.arrays || options.defaults)
            object.categories = [];
        if (message.categories && message.categories.length) {
            object.categories = [];
            for (var j = 0; j < message.categories.length; ++j)
                object.categories[j] = $root.CategoryBriefInfo.toObject(message.categories[j], options);
        }
        return object;
    };

    /**
     * Converts this CategoryBriefResponse to JSON.
     * @function toJSON
     * @memberof CategoryBriefResponse
     * @instance
     * @returns {Object.<string,*>} JSON object
     */
    CategoryBriefResponse.prototype.toJSON = function toJSON() {
        return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
    };

    /**
     * Gets the default type url for CategoryBriefResponse
     * @function getTypeUrl
     * @memberof CategoryBriefResponse
     * @static
     * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
     * @returns {string} The default type url
     */
    CategoryBriefResponse.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
        if (typeUrlPrefix === undefined) {
            typeUrlPrefix = "type.googleapis.com";
        }
        return typeUrlPrefix + "/CategoryBriefResponse";
    };

    return CategoryBriefResponse;
})();

$root.CategoryDetailResponse = (function() {

    /**
     * Properties of a CategoryDetailResponse.
     * @exports ICategoryDetailResponse
     * @interface ICategoryDetailResponse
     * @property {string|null} [categoryDetail] CategoryDetailResponse categoryDetail
     * @property {string|null} [detailURI] CategoryDetailResponse detailURI
     */

    /**
     * Constructs a new CategoryDetailResponse.
     * @exports CategoryDetailResponse
     * @classdesc Represents a CategoryDetailResponse.
     * @implements ICategoryDetailResponse
     * @constructor
     * @param {ICategoryDetailResponse=} [properties] Properties to set
     */
    function CategoryDetailResponse(properties) {
        if (properties)
            for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                if (properties[keys[i]] != null)
                    this[keys[i]] = properties[keys[i]];
    }

    /**
     * CategoryDetailResponse categoryDetail.
     * @member {string} categoryDetail
     * @memberof CategoryDetailResponse
     * @instance
     */
    CategoryDetailResponse.prototype.categoryDetail = "";

    /**
     * CategoryDetailResponse detailURI.
     * @member {string} detailURI
     * @memberof CategoryDetailResponse
     * @instance
     */
    CategoryDetailResponse.prototype.detailURI = "";

    /**
     * Creates a new CategoryDetailResponse instance using the specified properties.
     * @function create
     * @memberof CategoryDetailResponse
     * @static
     * @param {ICategoryDetailResponse=} [properties] Properties to set
     * @returns {CategoryDetailResponse} CategoryDetailResponse instance
     */
    CategoryDetailResponse.create = function create(properties) {
        return new CategoryDetailResponse(properties);
    };

    /**
     * Encodes the specified CategoryDetailResponse message. Does not implicitly {@link CategoryDetailResponse.verify|verify} messages.
     * @function encode
     * @memberof CategoryDetailResponse
     * @static
     * @param {ICategoryDetailResponse} message CategoryDetailResponse message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    CategoryDetailResponse.encode = function encode(message, writer) {
        if (!writer)
            writer = $Writer.create();
        if (message.categoryDetail != null && Object.hasOwnProperty.call(message, "categoryDetail"))
            writer.uint32(/* id 1, wireType 2 =*/10).string(message.categoryDetail);
        if (message.detailURI != null && Object.hasOwnProperty.call(message, "detailURI"))
            writer.uint32(/* id 2, wireType 2 =*/18).string(message.detailURI);
        return writer;
    };

    /**
     * Encodes the specified CategoryDetailResponse message, length delimited. Does not implicitly {@link CategoryDetailResponse.verify|verify} messages.
     * @function encodeDelimited
     * @memberof CategoryDetailResponse
     * @static
     * @param {ICategoryDetailResponse} message CategoryDetailResponse message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    CategoryDetailResponse.encodeDelimited = function encodeDelimited(message, writer) {
        return this.encode(message, writer).ldelim();
    };

    /**
     * Decodes a CategoryDetailResponse message from the specified reader or buffer.
     * @function decode
     * @memberof CategoryDetailResponse
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @param {number} [length] Message length if known beforehand
     * @returns {CategoryDetailResponse} CategoryDetailResponse
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    CategoryDetailResponse.decode = function decode(reader, length, error) {
        if (!(reader instanceof $Reader))
            reader = $Reader.create(reader);
        var end = length === undefined ? reader.len : reader.pos + length, message = new $root.CategoryDetailResponse();
        while (reader.pos < end) {
            var tag = reader.uint32();
            if (tag === error)
                break;
            switch (tag >>> 3) {
            case 1: {
                    message.categoryDetail = reader.string();
                    break;
                }
            case 2: {
                    message.detailURI = reader.string();
                    break;
                }
            default:
                reader.skipType(tag & 7);
                break;
            }
        }
        return message;
    };

    /**
     * Decodes a CategoryDetailResponse message from the specified reader or buffer, length delimited.
     * @function decodeDelimited
     * @memberof CategoryDetailResponse
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @returns {CategoryDetailResponse} CategoryDetailResponse
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    CategoryDetailResponse.decodeDelimited = function decodeDelimited(reader) {
        if (!(reader instanceof $Reader))
            reader = new $Reader(reader);
        return this.decode(reader, reader.uint32());
    };

    /**
     * Verifies a CategoryDetailResponse message.
     * @function verify
     * @memberof CategoryDetailResponse
     * @static
     * @param {Object.<string,*>} message Plain object to verify
     * @returns {string|null} `null` if valid, otherwise the reason why it is not
     */
    CategoryDetailResponse.verify = function verify(message) {
        if (typeof message !== "object" || message === null)
            return "object expected";
        if (message.categoryDetail != null && message.hasOwnProperty("categoryDetail"))
            if (!$util.isString(message.categoryDetail))
                return "categoryDetail: string expected";
        if (message.detailURI != null && message.hasOwnProperty("detailURI"))
            if (!$util.isString(message.detailURI))
                return "detailURI: string expected";
        return null;
    };

    /**
     * Creates a CategoryDetailResponse message from a plain object. Also converts values to their respective internal types.
     * @function fromObject
     * @memberof CategoryDetailResponse
     * @static
     * @param {Object.<string,*>} object Plain object
     * @returns {CategoryDetailResponse} CategoryDetailResponse
     */
    CategoryDetailResponse.fromObject = function fromObject(object) {
        if (object instanceof $root.CategoryDetailResponse)
            return object;
        var message = new $root.CategoryDetailResponse();
        if (object.categoryDetail != null)
            message.categoryDetail = String(object.categoryDetail);
        if (object.detailURI != null)
            message.detailURI = String(object.detailURI);
        return message;
    };

    /**
     * Creates a plain object from a CategoryDetailResponse message. Also converts values to other types if specified.
     * @function toObject
     * @memberof CategoryDetailResponse
     * @static
     * @param {CategoryDetailResponse} message CategoryDetailResponse
     * @param {$protobuf.IConversionOptions} [options] Conversion options
     * @returns {Object.<string,*>} Plain object
     */
    CategoryDetailResponse.toObject = function toObject(message, options) {
        if (!options)
            options = {};
        var object = {};
        if (options.defaults) {
            object.categoryDetail = "";
            object.detailURI = "";
        }
        if (message.categoryDetail != null && message.hasOwnProperty("categoryDetail"))
            object.categoryDetail = message.categoryDetail;
        if (message.detailURI != null && message.hasOwnProperty("detailURI"))
            object.detailURI = message.detailURI;
        return object;
    };

    /**
     * Converts this CategoryDetailResponse to JSON.
     * @function toJSON
     * @memberof CategoryDetailResponse
     * @instance
     * @returns {Object.<string,*>} JSON object
     */
    CategoryDetailResponse.prototype.toJSON = function toJSON() {
        return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
    };

    /**
     * Gets the default type url for CategoryDetailResponse
     * @function getTypeUrl
     * @memberof CategoryDetailResponse
     * @static
     * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
     * @returns {string} The default type url
     */
    CategoryDetailResponse.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
        if (typeUrlPrefix === undefined) {
            typeUrlPrefix = "type.googleapis.com";
        }
        return typeUrlPrefix + "/CategoryDetailResponse";
    };

    return CategoryDetailResponse;
})();

$root.CategoryRecord = (function() {

    /**
     * Properties of a CategoryRecord.
     * @exports ICategoryRecord
     * @interface ICategoryRecord
     * @property {string|null} [categoryKey] CategoryRecord categoryKey
     * @property {string|null} [categoryName] CategoryRecord categoryName
     * @property {string|null} [detail] CategoryRecord detail
     * @property {string|null} [bannerURI] CategoryRecord bannerURI
     * @property {boolean|null} [prioritized] CategoryRecord prioritized
     */

    /**
     * Constructs a new CategoryRecord.
     * @exports CategoryRecord
     * @classdesc Represents a CategoryRecord.
     * @implements ICategoryRecord
     * @constructor
     * @param {ICategoryRecord=} [properties] Properties to set
     */
    function CategoryRecord(properties) {
        if (properties)
            for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                if (properties[keys[i]] != null)
                    this[keys[i]] = properties[keys[i]];
    }

    /**
     * CategoryRecord categoryKey.
     * @member {string} categoryKey
     * @memberof CategoryRecord
     * @instance
     */
    CategoryRecord.prototype.categoryKey = "";

    /**
     * CategoryRecord categoryName.
     * @member {string} categoryName
     * @memberof CategoryRecord
     * @instance
     */
    CategoryRecord.prototype.categoryName = "";

    /**
     * CategoryRecord detail.
     * @member {string} detail
     * @memberof CategoryRecord
     * @instance
     */
    CategoryRecord.prototype.detail = "";

    /**
     * CategoryRecord bannerURI.
     * @member {string} bannerURI
     * @memberof CategoryRecord
     * @instance
     */
    CategoryRecord.prototype.bannerURI = "";

    /**
     * CategoryRecord prioritized.
     * @member {boolean} prioritized
     * @memberof CategoryRecord
     * @instance
     */
    CategoryRecord.prototype.prioritized = false;

    /**
     * Creates a new CategoryRecord instance using the specified properties.
     * @function create
     * @memberof CategoryRecord
     * @static
     * @param {ICategoryRecord=} [properties] Properties to set
     * @returns {CategoryRecord} CategoryRecord instance
     */
    CategoryRecord.create = function create(properties) {
        return new CategoryRecord(properties);
    };

    /**
     * Encodes the specified CategoryRecord message. Does not implicitly {@link CategoryRecord.verify|verify} messages.
     * @function encode
     * @memberof CategoryRecord
     * @static
     * @param {ICategoryRecord} message CategoryRecord message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    CategoryRecord.encode = function encode(message, writer) {
        if (!writer)
            writer = $Writer.create();
        if (message.categoryKey != null && Object.hasOwnProperty.call(message, "categoryKey"))
            writer.uint32(/* id 1, wireType 2 =*/10).string(message.categoryKey);
        if (message.categoryName != null && Object.hasOwnProperty.call(message, "categoryName"))
            writer.uint32(/* id 2, wireType 2 =*/18).string(message.categoryName);
        if (message.detail != null && Object.hasOwnProperty.call(message, "detail"))
            writer.uint32(/* id 3, wireType 2 =*/26).string(message.detail);
        if (message.bannerURI != null && Object.hasOwnProperty.call(message, "bannerURI"))
            writer.uint32(/* id 4, wireType 2 =*/34).string(message.bannerURI);
        if (message.prioritized != null && Object.hasOwnProperty.call(message, "prioritized"))
            writer.uint32(/* id 5, wireType 0 =*/40).bool(message.prioritized);
        return writer;
    };

    /**
     * Encodes the specified CategoryRecord message, length delimited. Does not implicitly {@link CategoryRecord.verify|verify} messages.
     * @function encodeDelimited
     * @memberof CategoryRecord
     * @static
     * @param {ICategoryRecord} message CategoryRecord message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    CategoryRecord.encodeDelimited = function encodeDelimited(message, writer) {
        return this.encode(message, writer).ldelim();
    };

    /**
     * Decodes a CategoryRecord message from the specified reader or buffer.
     * @function decode
     * @memberof CategoryRecord
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @param {number} [length] Message length if known beforehand
     * @returns {CategoryRecord} CategoryRecord
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    CategoryRecord.decode = function decode(reader, length, error) {
        if (!(reader instanceof $Reader))
            reader = $Reader.create(reader);
        var end = length === undefined ? reader.len : reader.pos + length, message = new $root.CategoryRecord();
        while (reader.pos < end) {
            var tag = reader.uint32();
            if (tag === error)
                break;
            switch (tag >>> 3) {
            case 1: {
                    message.categoryKey = reader.string();
                    break;
                }
            case 2: {
                    message.categoryName = reader.string();
                    break;
                }
            case 3: {
                    message.detail = reader.string();
                    break;
                }
            case 4: {
                    message.bannerURI = reader.string();
                    break;
                }
            case 5: {
                    message.prioritized = reader.bool();
                    break;
                }
            default:
                reader.skipType(tag & 7);
                break;
            }
        }
        return message;
    };

    /**
     * Decodes a CategoryRecord message from the specified reader or buffer, length delimited.
     * @function decodeDelimited
     * @memberof CategoryRecord
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @returns {CategoryRecord} CategoryRecord
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    CategoryRecord.decodeDelimited = function decodeDelimited(reader) {
        if (!(reader instanceof $Reader))
            reader = new $Reader(reader);
        return this.decode(reader, reader.uint32());
    };

    /**
     * Verifies a CategoryRecord message.
     * @function verify
     * @memberof CategoryRecord
     * @static
     * @param {Object.<string,*>} message Plain object to verify
     * @returns {string|null} `null` if valid, otherwise the reason why it is not
     */
    CategoryRecord.verify = function verify(message) {
        if (typeof message !== "object" || message === null)
            return "object expected";
        if (message.categoryKey != null && message.hasOwnProperty("categoryKey"))
            if (!$util.isString(message.categoryKey))
                return "categoryKey: string expected";
        if (message.categoryName != null && message.hasOwnProperty("categoryName"))
            if (!$util.isString(message.categoryName))
                return "categoryName: string expected";
        if (message.detail != null && message.hasOwnProperty("detail"))
            if (!$util.isString(message.detail))
                return "detail: string expected";
        if (message.bannerURI != null && message.hasOwnProperty("bannerURI"))
            if (!$util.isString(message.bannerURI))
                return "bannerURI: string expected";
        if (message.prioritized != null && message.hasOwnProperty("prioritized"))
            if (typeof message.prioritized !== "boolean")
                return "prioritized: boolean expected";
        return null;
    };

    /**
     * Creates a CategoryRecord message from a plain object. Also converts values to their respective internal types.
     * @function fromObject
     * @memberof CategoryRecord
     * @static
     * @param {Object.<string,*>} object Plain object
     * @returns {CategoryRecord} CategoryRecord
     */
    CategoryRecord.fromObject = function fromObject(object) {
        if (object instanceof $root.CategoryRecord)
            return object;
        var message = new $root.CategoryRecord();
        if (object.categoryKey != null)
            message.categoryKey = String(object.categoryKey);
        if (object.categoryName != null)
            message.categoryName = String(object.categoryName);
        if (object.detail != null)
            message.detail = String(object.detail);
        if (object.bannerURI != null)
            message.bannerURI = String(object.bannerURI);
        if (object.prioritized != null)
            message.prioritized = Boolean(object.prioritized);
        return message;
    };

    /**
     * Creates a plain object from a CategoryRecord message. Also converts values to other types if specified.
     * @function toObject
     * @memberof CategoryRecord
     * @static
     * @param {CategoryRecord} message CategoryRecord
     * @param {$protobuf.IConversionOptions} [options] Conversion options
     * @returns {Object.<string,*>} Plain object
     */
    CategoryRecord.toObject = function toObject(message, options) {
        if (!options)
            options = {};
        var object = {};
        if (options.defaults) {
            object.categoryKey = "";
            object.categoryName = "";
            object.detail = "";
            object.bannerURI = "";
            object.prioritized = false;
        }
        if (message.categoryKey != null && message.hasOwnProperty("categoryKey"))
            object.categoryKey = message.categoryKey;
        if (message.categoryName != null && message.hasOwnProperty("categoryName"))
            object.categoryName = message.categoryName;
        if (message.detail != null && message.hasOwnProperty("detail"))
            object.detail = message.detail;
        if (message.bannerURI != null && message.hasOwnProperty("bannerURI"))
            object.bannerURI = message.bannerURI;
        if (message.prioritized != null && message.hasOwnProperty("prioritized"))
            object.prioritized = message.prioritized;
        return object;
    };

    /**
     * Converts this CategoryRecord to JSON.
     * @function toJSON
     * @memberof CategoryRecord
     * @instance
     * @returns {Object.<string,*>} JSON object
     */
    CategoryRecord.prototype.toJSON = function toJSON() {
        return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
    };

    /**
     * Gets the default type url for CategoryRecord
     * @function getTypeUrl
     * @memberof CategoryRecord
     * @static
     * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
     * @returns {string} The default type url
     */
    CategoryRecord.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
        if (typeUrlPrefix === undefined) {
            typeUrlPrefix = "type.googleapis.com";
        }
        return typeUrlPrefix + "/CategoryRecord";
    };

    return CategoryRecord;
})();

$root.CategoryRecordResponse = (function() {

    /**
     * Properties of a CategoryRecordResponse.
     * @exports ICategoryRecordResponse
     * @interface ICategoryRecordResponse
     * @property {Array.<ICategoryRecord>|null} [records] CategoryRecordResponse records
     */

    /**
     * Constructs a new CategoryRecordResponse.
     * @exports CategoryRecordResponse
     * @classdesc Represents a CategoryRecordResponse.
     * @implements ICategoryRecordResponse
     * @constructor
     * @param {ICategoryRecordResponse=} [properties] Properties to set
     */
    function CategoryRecordResponse(properties) {
        this.records = [];
        if (properties)
            for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                if (properties[keys[i]] != null)
                    this[keys[i]] = properties[keys[i]];
    }

    /**
     * CategoryRecordResponse records.
     * @member {Array.<ICategoryRecord>} records
     * @memberof CategoryRecordResponse
     * @instance
     */
    CategoryRecordResponse.prototype.records = $util.emptyArray;

    /**
     * Creates a new CategoryRecordResponse instance using the specified properties.
     * @function create
     * @memberof CategoryRecordResponse
     * @static
     * @param {ICategoryRecordResponse=} [properties] Properties to set
     * @returns {CategoryRecordResponse} CategoryRecordResponse instance
     */
    CategoryRecordResponse.create = function create(properties) {
        return new CategoryRecordResponse(properties);
    };

    /**
     * Encodes the specified CategoryRecordResponse message. Does not implicitly {@link CategoryRecordResponse.verify|verify} messages.
     * @function encode
     * @memberof CategoryRecordResponse
     * @static
     * @param {ICategoryRecordResponse} message CategoryRecordResponse message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    CategoryRecordResponse.encode = function encode(message, writer) {
        if (!writer)
            writer = $Writer.create();
        if (message.records != null && message.records.length)
            for (var i = 0; i < message.records.length; ++i)
                $root.CategoryRecord.encode(message.records[i], writer.uint32(/* id 1, wireType 2 =*/10).fork()).ldelim();
        return writer;
    };

    /**
     * Encodes the specified CategoryRecordResponse message, length delimited. Does not implicitly {@link CategoryRecordResponse.verify|verify} messages.
     * @function encodeDelimited
     * @memberof CategoryRecordResponse
     * @static
     * @param {ICategoryRecordResponse} message CategoryRecordResponse message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    CategoryRecordResponse.encodeDelimited = function encodeDelimited(message, writer) {
        return this.encode(message, writer).ldelim();
    };

    /**
     * Decodes a CategoryRecordResponse message from the specified reader or buffer.
     * @function decode
     * @memberof CategoryRecordResponse
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @param {number} [length] Message length if known beforehand
     * @returns {CategoryRecordResponse} CategoryRecordResponse
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    CategoryRecordResponse.decode = function decode(reader, length, error) {
        if (!(reader instanceof $Reader))
            reader = $Reader.create(reader);
        var end = length === undefined ? reader.len : reader.pos + length, message = new $root.CategoryRecordResponse();
        while (reader.pos < end) {
            var tag = reader.uint32();
            if (tag === error)
                break;
            switch (tag >>> 3) {
            case 1: {
                    if (!(message.records && message.records.length))
                        message.records = [];
                    message.records.push($root.CategoryRecord.decode(reader, reader.uint32()));
                    break;
                }
            default:
                reader.skipType(tag & 7);
                break;
            }
        }
        return message;
    };

    /**
     * Decodes a CategoryRecordResponse message from the specified reader or buffer, length delimited.
     * @function decodeDelimited
     * @memberof CategoryRecordResponse
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @returns {CategoryRecordResponse} CategoryRecordResponse
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    CategoryRecordResponse.decodeDelimited = function decodeDelimited(reader) {
        if (!(reader instanceof $Reader))
            reader = new $Reader(reader);
        return this.decode(reader, reader.uint32());
    };

    /**
     * Verifies a CategoryRecordResponse message.
     * @function verify
     * @memberof CategoryRecordResponse
     * @static
     * @param {Object.<string,*>} message Plain object to verify
     * @returns {string|null} `null` if valid, otherwise the reason why it is not
     */
    CategoryRecordResponse.verify = function verify(message) {
        if (typeof message !== "object" || message === null)
            return "object expected";
        if (message.records != null && message.hasOwnProperty("records")) {
            if (!Array.isArray(message.records))
                return "records: array expected";
            for (var i = 0; i < message.records.length; ++i) {
                var error = $root.CategoryRecord.verify(message.records[i]);
                if (error)
                    return "records." + error;
            }
        }
        return null;
    };

    /**
     * Creates a CategoryRecordResponse message from a plain object. Also converts values to their respective internal types.
     * @function fromObject
     * @memberof CategoryRecordResponse
     * @static
     * @param {Object.<string,*>} object Plain object
     * @returns {CategoryRecordResponse} CategoryRecordResponse
     */
    CategoryRecordResponse.fromObject = function fromObject(object) {
        if (object instanceof $root.CategoryRecordResponse)
            return object;
        var message = new $root.CategoryRecordResponse();
        if (object.records) {
            if (!Array.isArray(object.records))
                throw TypeError(".CategoryRecordResponse.records: array expected");
            message.records = [];
            for (var i = 0; i < object.records.length; ++i) {
                if (typeof object.records[i] !== "object")
                    throw TypeError(".CategoryRecordResponse.records: object expected");
                message.records[i] = $root.CategoryRecord.fromObject(object.records[i]);
            }
        }
        return message;
    };

    /**
     * Creates a plain object from a CategoryRecordResponse message. Also converts values to other types if specified.
     * @function toObject
     * @memberof CategoryRecordResponse
     * @static
     * @param {CategoryRecordResponse} message CategoryRecordResponse
     * @param {$protobuf.IConversionOptions} [options] Conversion options
     * @returns {Object.<string,*>} Plain object
     */
    CategoryRecordResponse.toObject = function toObject(message, options) {
        if (!options)
            options = {};
        var object = {};
        if (options.arrays || options.defaults)
            object.records = [];
        if (message.records && message.records.length) {
            object.records = [];
            for (var j = 0; j < message.records.length; ++j)
                object.records[j] = $root.CategoryRecord.toObject(message.records[j], options);
        }
        return object;
    };

    /**
     * Converts this CategoryRecordResponse to JSON.
     * @function toJSON
     * @memberof CategoryRecordResponse
     * @instance
     * @returns {Object.<string,*>} JSON object
     */
    CategoryRecordResponse.prototype.toJSON = function toJSON() {
        return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
    };

    /**
     * Gets the default type url for CategoryRecordResponse
     * @function getTypeUrl
     * @memberof CategoryRecordResponse
     * @static
     * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
     * @returns {string} The default type url
     */
    CategoryRecordResponse.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
        if (typeUrlPrefix === undefined) {
            typeUrlPrefix = "type.googleapis.com";
        }
        return typeUrlPrefix + "/CategoryRecordResponse";
    };

    return CategoryRecordResponse;
})();

$root.CategoryModifyRequest = (function() {

    /**
     * Properties of a CategoryModifyRequest.
     * @exports ICategoryModifyRequest
     * @interface ICategoryModifyRequest
     * @property {string|null} [adminCredential] CategoryModifyRequest adminCredential
     * @property {string|null} [categoryKey] CategoryModifyRequest categoryKey
     * @property {string|null} [categoryName] CategoryModifyRequest categoryName
     * @property {string|null} [categoryDetail] CategoryModifyRequest categoryDetail
     * @property {boolean|null} [prioritized] CategoryModifyRequest prioritized
     * @property {ModifyOperation|null} [operation] CategoryModifyRequest operation
     */

    /**
     * Constructs a new CategoryModifyRequest.
     * @exports CategoryModifyRequest
     * @classdesc Represents a CategoryModifyRequest.
     * @implements ICategoryModifyRequest
     * @constructor
     * @param {ICategoryModifyRequest=} [properties] Properties to set
     */
    function CategoryModifyRequest(properties) {
        if (properties)
            for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                if (properties[keys[i]] != null)
                    this[keys[i]] = properties[keys[i]];
    }

    /**
     * CategoryModifyRequest adminCredential.
     * @member {string} adminCredential
     * @memberof CategoryModifyRequest
     * @instance
     */
    CategoryModifyRequest.prototype.adminCredential = "";

    /**
     * CategoryModifyRequest categoryKey.
     * @member {string} categoryKey
     * @memberof CategoryModifyRequest
     * @instance
     */
    CategoryModifyRequest.prototype.categoryKey = "";

    /**
     * CategoryModifyRequest categoryName.
     * @member {string} categoryName
     * @memberof CategoryModifyRequest
     * @instance
     */
    CategoryModifyRequest.prototype.categoryName = "";

    /**
     * CategoryModifyRequest categoryDetail.
     * @member {string} categoryDetail
     * @memberof CategoryModifyRequest
     * @instance
     */
    CategoryModifyRequest.prototype.categoryDetail = "";

    /**
     * CategoryModifyRequest prioritized.
     * @member {boolean} prioritized
     * @memberof CategoryModifyRequest
     * @instance
     */
    CategoryModifyRequest.prototype.prioritized = false;

    /**
     * CategoryModifyRequest operation.
     * @member {ModifyOperation} operation
     * @memberof CategoryModifyRequest
     * @instance
     */
    CategoryModifyRequest.prototype.operation = 0;

    /**
     * Creates a new CategoryModifyRequest instance using the specified properties.
     * @function create
     * @memberof CategoryModifyRequest
     * @static
     * @param {ICategoryModifyRequest=} [properties] Properties to set
     * @returns {CategoryModifyRequest} CategoryModifyRequest instance
     */
    CategoryModifyRequest.create = function create(properties) {
        return new CategoryModifyRequest(properties);
    };

    /**
     * Encodes the specified CategoryModifyRequest message. Does not implicitly {@link CategoryModifyRequest.verify|verify} messages.
     * @function encode
     * @memberof CategoryModifyRequest
     * @static
     * @param {ICategoryModifyRequest} message CategoryModifyRequest message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    CategoryModifyRequest.encode = function encode(message, writer) {
        if (!writer)
            writer = $Writer.create();
        if (message.adminCredential != null && Object.hasOwnProperty.call(message, "adminCredential"))
            writer.uint32(/* id 1, wireType 2 =*/10).string(message.adminCredential);
        if (message.categoryKey != null && Object.hasOwnProperty.call(message, "categoryKey"))
            writer.uint32(/* id 2, wireType 2 =*/18).string(message.categoryKey);
        if (message.categoryName != null && Object.hasOwnProperty.call(message, "categoryName"))
            writer.uint32(/* id 3, wireType 2 =*/26).string(message.categoryName);
        if (message.categoryDetail != null && Object.hasOwnProperty.call(message, "categoryDetail"))
            writer.uint32(/* id 4, wireType 2 =*/34).string(message.categoryDetail);
        if (message.prioritized != null && Object.hasOwnProperty.call(message, "prioritized"))
            writer.uint32(/* id 5, wireType 0 =*/40).bool(message.prioritized);
        if (message.operation != null && Object.hasOwnProperty.call(message, "operation"))
            writer.uint32(/* id 6, wireType 0 =*/48).int32(message.operation);
        return writer;
    };

    /**
     * Encodes the specified CategoryModifyRequest message, length delimited. Does not implicitly {@link CategoryModifyRequest.verify|verify} messages.
     * @function encodeDelimited
     * @memberof CategoryModifyRequest
     * @static
     * @param {ICategoryModifyRequest} message CategoryModifyRequest message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    CategoryModifyRequest.encodeDelimited = function encodeDelimited(message, writer) {
        return this.encode(message, writer).ldelim();
    };

    /**
     * Decodes a CategoryModifyRequest message from the specified reader or buffer.
     * @function decode
     * @memberof CategoryModifyRequest
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @param {number} [length] Message length if known beforehand
     * @returns {CategoryModifyRequest} CategoryModifyRequest
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    CategoryModifyRequest.decode = function decode(reader, length, error) {
        if (!(reader instanceof $Reader))
            reader = $Reader.create(reader);
        var end = length === undefined ? reader.len : reader.pos + length, message = new $root.CategoryModifyRequest();
        while (reader.pos < end) {
            var tag = reader.uint32();
            if (tag === error)
                break;
            switch (tag >>> 3) {
            case 1: {
                    message.adminCredential = reader.string();
                    break;
                }
            case 2: {
                    message.categoryKey = reader.string();
                    break;
                }
            case 3: {
                    message.categoryName = reader.string();
                    break;
                }
            case 4: {
                    message.categoryDetail = reader.string();
                    break;
                }
            case 5: {
                    message.prioritized = reader.bool();
                    break;
                }
            case 6: {
                    message.operation = reader.int32();
                    break;
                }
            default:
                reader.skipType(tag & 7);
                break;
            }
        }
        return message;
    };

    /**
     * Decodes a CategoryModifyRequest message from the specified reader or buffer, length delimited.
     * @function decodeDelimited
     * @memberof CategoryModifyRequest
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @returns {CategoryModifyRequest} CategoryModifyRequest
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    CategoryModifyRequest.decodeDelimited = function decodeDelimited(reader) {
        if (!(reader instanceof $Reader))
            reader = new $Reader(reader);
        return this.decode(reader, reader.uint32());
    };

    /**
     * Verifies a CategoryModifyRequest message.
     * @function verify
     * @memberof CategoryModifyRequest
     * @static
     * @param {Object.<string,*>} message Plain object to verify
     * @returns {string|null} `null` if valid, otherwise the reason why it is not
     */
    CategoryModifyRequest.verify = function verify(message) {
        if (typeof message !== "object" || message === null)
            return "object expected";
        if (message.adminCredential != null && message.hasOwnProperty("adminCredential"))
            if (!$util.isString(message.adminCredential))
                return "adminCredential: string expected";
        if (message.categoryKey != null && message.hasOwnProperty("categoryKey"))
            if (!$util.isString(message.categoryKey))
                return "categoryKey: string expected";
        if (message.categoryName != null && message.hasOwnProperty("categoryName"))
            if (!$util.isString(message.categoryName))
                return "categoryName: string expected";
        if (message.categoryDetail != null && message.hasOwnProperty("categoryDetail"))
            if (!$util.isString(message.categoryDetail))
                return "categoryDetail: string expected";
        if (message.prioritized != null && message.hasOwnProperty("prioritized"))
            if (typeof message.prioritized !== "boolean")
                return "prioritized: boolean expected";
        if (message.operation != null && message.hasOwnProperty("operation"))
            switch (message.operation) {
            default:
                return "operation: enum value expected";
            case 0:
            case 1:
            case 2:
                break;
            }
        return null;
    };

    /**
     * Creates a CategoryModifyRequest message from a plain object. Also converts values to their respective internal types.
     * @function fromObject
     * @memberof CategoryModifyRequest
     * @static
     * @param {Object.<string,*>} object Plain object
     * @returns {CategoryModifyRequest} CategoryModifyRequest
     */
    CategoryModifyRequest.fromObject = function fromObject(object) {
        if (object instanceof $root.CategoryModifyRequest)
            return object;
        var message = new $root.CategoryModifyRequest();
        if (object.adminCredential != null)
            message.adminCredential = String(object.adminCredential);
        if (object.categoryKey != null)
            message.categoryKey = String(object.categoryKey);
        if (object.categoryName != null)
            message.categoryName = String(object.categoryName);
        if (object.categoryDetail != null)
            message.categoryDetail = String(object.categoryDetail);
        if (object.prioritized != null)
            message.prioritized = Boolean(object.prioritized);
        switch (object.operation) {
        default:
            if (typeof object.operation === "number") {
                message.operation = object.operation;
                break;
            }
            break;
        case "OP_ADD":
        case 0:
            message.operation = 0;
            break;
        case "OP_REMOVE":
        case 1:
            message.operation = 1;
            break;
        case "OP_MODIFY":
        case 2:
            message.operation = 2;
            break;
        }
        return message;
    };

    /**
     * Creates a plain object from a CategoryModifyRequest message. Also converts values to other types if specified.
     * @function toObject
     * @memberof CategoryModifyRequest
     * @static
     * @param {CategoryModifyRequest} message CategoryModifyRequest
     * @param {$protobuf.IConversionOptions} [options] Conversion options
     * @returns {Object.<string,*>} Plain object
     */
    CategoryModifyRequest.toObject = function toObject(message, options) {
        if (!options)
            options = {};
        var object = {};
        if (options.defaults) {
            object.adminCredential = "";
            object.categoryKey = "";
            object.categoryName = "";
            object.categoryDetail = "";
            object.prioritized = false;
            object.operation = options.enums === String ? "OP_ADD" : 0;
        }
        if (message.adminCredential != null && message.hasOwnProperty("adminCredential"))
            object.adminCredential = message.adminCredential;
        if (message.categoryKey != null && message.hasOwnProperty("categoryKey"))
            object.categoryKey = message.categoryKey;
        if (message.categoryName != null && message.hasOwnProperty("categoryName"))
            object.categoryName = message.categoryName;
        if (message.categoryDetail != null && message.hasOwnProperty("categoryDetail"))
            object.categoryDetail = message.categoryDetail;
        if (message.prioritized != null && message.hasOwnProperty("prioritized"))
            object.prioritized = message.prioritized;
        if (message.operation != null && message.hasOwnProperty("operation"))
            object.operation = options.enums === String ? $root.ModifyOperation[message.operation] === undefined ? message.operation : $root.ModifyOperation[message.operation] : message.operation;
        return object;
    };

    /**
     * Converts this CategoryModifyRequest to JSON.
     * @function toJSON
     * @memberof CategoryModifyRequest
     * @instance
     * @returns {Object.<string,*>} JSON object
     */
    CategoryModifyRequest.prototype.toJSON = function toJSON() {
        return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
    };

    /**
     * Gets the default type url for CategoryModifyRequest
     * @function getTypeUrl
     * @memberof CategoryModifyRequest
     * @static
     * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
     * @returns {string} The default type url
     */
    CategoryModifyRequest.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
        if (typeUrlPrefix === undefined) {
            typeUrlPrefix = "type.googleapis.com";
        }
        return typeUrlPrefix + "/CategoryModifyRequest";
    };

    return CategoryModifyRequest;
})();

$root.Decimal = (function() {

    /**
     * Properties of a Decimal.
     * @exports IDecimal
     * @interface IDecimal
     * @property {number|null} [scale] Decimal scale
     * @property {number|null} [unscale] Decimal unscale
     */

    /**
     * Constructs a new Decimal.
     * @exports Decimal
     * @classdesc Represents a Decimal.
     * @implements IDecimal
     * @constructor
     * @param {IDecimal=} [properties] Properties to set
     */
    function Decimal(properties) {
        if (properties)
            for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                if (properties[keys[i]] != null)
                    this[keys[i]] = properties[keys[i]];
    }

    /**
     * Decimal scale.
     * @member {number} scale
     * @memberof Decimal
     * @instance
     */
    Decimal.prototype.scale = 0;

    /**
     * Decimal unscale.
     * @member {number} unscale
     * @memberof Decimal
     * @instance
     */
    Decimal.prototype.unscale = 0;

    /**
     * Creates a new Decimal instance using the specified properties.
     * @function create
     * @memberof Decimal
     * @static
     * @param {IDecimal=} [properties] Properties to set
     * @returns {Decimal} Decimal instance
     */
    Decimal.create = function create(properties) {
        return new Decimal(properties);
    };

    /**
     * Encodes the specified Decimal message. Does not implicitly {@link Decimal.verify|verify} messages.
     * @function encode
     * @memberof Decimal
     * @static
     * @param {IDecimal} message Decimal message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    Decimal.encode = function encode(message, writer) {
        if (!writer)
            writer = $Writer.create();
        if (message.scale != null && Object.hasOwnProperty.call(message, "scale"))
            writer.uint32(/* id 1, wireType 0 =*/8).uint32(message.scale);
        if (message.unscale != null && Object.hasOwnProperty.call(message, "unscale"))
            writer.uint32(/* id 2, wireType 0 =*/16).uint32(message.unscale);
        return writer;
    };

    /**
     * Encodes the specified Decimal message, length delimited. Does not implicitly {@link Decimal.verify|verify} messages.
     * @function encodeDelimited
     * @memberof Decimal
     * @static
     * @param {IDecimal} message Decimal message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    Decimal.encodeDelimited = function encodeDelimited(message, writer) {
        return this.encode(message, writer).ldelim();
    };

    /**
     * Decodes a Decimal message from the specified reader or buffer.
     * @function decode
     * @memberof Decimal
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @param {number} [length] Message length if known beforehand
     * @returns {Decimal} Decimal
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    Decimal.decode = function decode(reader, length, error) {
        if (!(reader instanceof $Reader))
            reader = $Reader.create(reader);
        var end = length === undefined ? reader.len : reader.pos + length, message = new $root.Decimal();
        while (reader.pos < end) {
            var tag = reader.uint32();
            if (tag === error)
                break;
            switch (tag >>> 3) {
            case 1: {
                    message.scale = reader.uint32();
                    break;
                }
            case 2: {
                    message.unscale = reader.uint32();
                    break;
                }
            default:
                reader.skipType(tag & 7);
                break;
            }
        }
        return message;
    };

    /**
     * Decodes a Decimal message from the specified reader or buffer, length delimited.
     * @function decodeDelimited
     * @memberof Decimal
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @returns {Decimal} Decimal
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    Decimal.decodeDelimited = function decodeDelimited(reader) {
        if (!(reader instanceof $Reader))
            reader = new $Reader(reader);
        return this.decode(reader, reader.uint32());
    };

    /**
     * Verifies a Decimal message.
     * @function verify
     * @memberof Decimal
     * @static
     * @param {Object.<string,*>} message Plain object to verify
     * @returns {string|null} `null` if valid, otherwise the reason why it is not
     */
    Decimal.verify = function verify(message) {
        if (typeof message !== "object" || message === null)
            return "object expected";
        if (message.scale != null && message.hasOwnProperty("scale"))
            if (!$util.isInteger(message.scale))
                return "scale: integer expected";
        if (message.unscale != null && message.hasOwnProperty("unscale"))
            if (!$util.isInteger(message.unscale))
                return "unscale: integer expected";
        return null;
    };

    /**
     * Creates a Decimal message from a plain object. Also converts values to their respective internal types.
     * @function fromObject
     * @memberof Decimal
     * @static
     * @param {Object.<string,*>} object Plain object
     * @returns {Decimal} Decimal
     */
    Decimal.fromObject = function fromObject(object) {
        if (object instanceof $root.Decimal)
            return object;
        var message = new $root.Decimal();
        if (object.scale != null)
            message.scale = object.scale >>> 0;
        if (object.unscale != null)
            message.unscale = object.unscale >>> 0;
        return message;
    };

    /**
     * Creates a plain object from a Decimal message. Also converts values to other types if specified.
     * @function toObject
     * @memberof Decimal
     * @static
     * @param {Decimal} message Decimal
     * @param {$protobuf.IConversionOptions} [options] Conversion options
     * @returns {Object.<string,*>} Plain object
     */
    Decimal.toObject = function toObject(message, options) {
        if (!options)
            options = {};
        var object = {};
        if (options.defaults) {
            object.scale = 0;
            object.unscale = 0;
        }
        if (message.scale != null && message.hasOwnProperty("scale"))
            object.scale = message.scale;
        if (message.unscale != null && message.hasOwnProperty("unscale"))
            object.unscale = message.unscale;
        return object;
    };

    /**
     * Converts this Decimal to JSON.
     * @function toJSON
     * @memberof Decimal
     * @instance
     * @returns {Object.<string,*>} JSON object
     */
    Decimal.prototype.toJSON = function toJSON() {
        return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
    };

    /**
     * Gets the default type url for Decimal
     * @function getTypeUrl
     * @memberof Decimal
     * @static
     * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
     * @returns {string} The default type url
     */
    Decimal.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
        if (typeUrlPrefix === undefined) {
            typeUrlPrefix = "type.googleapis.com";
        }
        return typeUrlPrefix + "/Decimal";
    };

    return Decimal;
})();

$root.CommodityCreateRequest = (function() {

    /**
     * Properties of a CommodityCreateRequest.
     * @exports ICommodityCreateRequest
     * @interface ICommodityCreateRequest
     * @property {string|null} [credential] CommodityCreateRequest credential
     * @property {string|null} [commodityName] CommodityCreateRequest commodityName
     * @property {string|null} [detail] CommodityCreateRequest detail
     * @property {string|null} [producer] CommodityCreateRequest producer
     */

    /**
     * Constructs a new CommodityCreateRequest.
     * @exports CommodityCreateRequest
     * @classdesc Represents a CommodityCreateRequest.
     * @implements ICommodityCreateRequest
     * @constructor
     * @param {ICommodityCreateRequest=} [properties] Properties to set
     */
    function CommodityCreateRequest(properties) {
        if (properties)
            for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                if (properties[keys[i]] != null)
                    this[keys[i]] = properties[keys[i]];
    }

    /**
     * CommodityCreateRequest credential.
     * @member {string} credential
     * @memberof CommodityCreateRequest
     * @instance
     */
    CommodityCreateRequest.prototype.credential = "";

    /**
     * CommodityCreateRequest commodityName.
     * @member {string} commodityName
     * @memberof CommodityCreateRequest
     * @instance
     */
    CommodityCreateRequest.prototype.commodityName = "";

    /**
     * CommodityCreateRequest detail.
     * @member {string} detail
     * @memberof CommodityCreateRequest
     * @instance
     */
    CommodityCreateRequest.prototype.detail = "";

    /**
     * CommodityCreateRequest producer.
     * @member {string} producer
     * @memberof CommodityCreateRequest
     * @instance
     */
    CommodityCreateRequest.prototype.producer = "";

    /**
     * Creates a new CommodityCreateRequest instance using the specified properties.
     * @function create
     * @memberof CommodityCreateRequest
     * @static
     * @param {ICommodityCreateRequest=} [properties] Properties to set
     * @returns {CommodityCreateRequest} CommodityCreateRequest instance
     */
    CommodityCreateRequest.create = function create(properties) {
        return new CommodityCreateRequest(properties);
    };

    /**
     * Encodes the specified CommodityCreateRequest message. Does not implicitly {@link CommodityCreateRequest.verify|verify} messages.
     * @function encode
     * @memberof CommodityCreateRequest
     * @static
     * @param {ICommodityCreateRequest} message CommodityCreateRequest message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    CommodityCreateRequest.encode = function encode(message, writer) {
        if (!writer)
            writer = $Writer.create();
        if (message.credential != null && Object.hasOwnProperty.call(message, "credential"))
            writer.uint32(/* id 1, wireType 2 =*/10).string(message.credential);
        if (message.commodityName != null && Object.hasOwnProperty.call(message, "commodityName"))
            writer.uint32(/* id 2, wireType 2 =*/18).string(message.commodityName);
        if (message.detail != null && Object.hasOwnProperty.call(message, "detail"))
            writer.uint32(/* id 3, wireType 2 =*/26).string(message.detail);
        if (message.producer != null && Object.hasOwnProperty.call(message, "producer"))
            writer.uint32(/* id 4, wireType 2 =*/34).string(message.producer);
        return writer;
    };

    /**
     * Encodes the specified CommodityCreateRequest message, length delimited. Does not implicitly {@link CommodityCreateRequest.verify|verify} messages.
     * @function encodeDelimited
     * @memberof CommodityCreateRequest
     * @static
     * @param {ICommodityCreateRequest} message CommodityCreateRequest message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    CommodityCreateRequest.encodeDelimited = function encodeDelimited(message, writer) {
        return this.encode(message, writer).ldelim();
    };

    /**
     * Decodes a CommodityCreateRequest message from the specified reader or buffer.
     * @function decode
     * @memberof CommodityCreateRequest
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @param {number} [length] Message length if known beforehand
     * @returns {CommodityCreateRequest} CommodityCreateRequest
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    CommodityCreateRequest.decode = function decode(reader, length, error) {
        if (!(reader instanceof $Reader))
            reader = $Reader.create(reader);
        var end = length === undefined ? reader.len : reader.pos + length, message = new $root.CommodityCreateRequest();
        while (reader.pos < end) {
            var tag = reader.uint32();
            if (tag === error)
                break;
            switch (tag >>> 3) {
            case 1: {
                    message.credential = reader.string();
                    break;
                }
            case 2: {
                    message.commodityName = reader.string();
                    break;
                }
            case 3: {
                    message.detail = reader.string();
                    break;
                }
            case 4: {
                    message.producer = reader.string();
                    break;
                }
            default:
                reader.skipType(tag & 7);
                break;
            }
        }
        return message;
    };

    /**
     * Decodes a CommodityCreateRequest message from the specified reader or buffer, length delimited.
     * @function decodeDelimited
     * @memberof CommodityCreateRequest
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @returns {CommodityCreateRequest} CommodityCreateRequest
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    CommodityCreateRequest.decodeDelimited = function decodeDelimited(reader) {
        if (!(reader instanceof $Reader))
            reader = new $Reader(reader);
        return this.decode(reader, reader.uint32());
    };

    /**
     * Verifies a CommodityCreateRequest message.
     * @function verify
     * @memberof CommodityCreateRequest
     * @static
     * @param {Object.<string,*>} message Plain object to verify
     * @returns {string|null} `null` if valid, otherwise the reason why it is not
     */
    CommodityCreateRequest.verify = function verify(message) {
        if (typeof message !== "object" || message === null)
            return "object expected";
        if (message.credential != null && message.hasOwnProperty("credential"))
            if (!$util.isString(message.credential))
                return "credential: string expected";
        if (message.commodityName != null && message.hasOwnProperty("commodityName"))
            if (!$util.isString(message.commodityName))
                return "commodityName: string expected";
        if (message.detail != null && message.hasOwnProperty("detail"))
            if (!$util.isString(message.detail))
                return "detail: string expected";
        if (message.producer != null && message.hasOwnProperty("producer"))
            if (!$util.isString(message.producer))
                return "producer: string expected";
        return null;
    };

    /**
     * Creates a CommodityCreateRequest message from a plain object. Also converts values to their respective internal types.
     * @function fromObject
     * @memberof CommodityCreateRequest
     * @static
     * @param {Object.<string,*>} object Plain object
     * @returns {CommodityCreateRequest} CommodityCreateRequest
     */
    CommodityCreateRequest.fromObject = function fromObject(object) {
        if (object instanceof $root.CommodityCreateRequest)
            return object;
        var message = new $root.CommodityCreateRequest();
        if (object.credential != null)
            message.credential = String(object.credential);
        if (object.commodityName != null)
            message.commodityName = String(object.commodityName);
        if (object.detail != null)
            message.detail = String(object.detail);
        if (object.producer != null)
            message.producer = String(object.producer);
        return message;
    };

    /**
     * Creates a plain object from a CommodityCreateRequest message. Also converts values to other types if specified.
     * @function toObject
     * @memberof CommodityCreateRequest
     * @static
     * @param {CommodityCreateRequest} message CommodityCreateRequest
     * @param {$protobuf.IConversionOptions} [options] Conversion options
     * @returns {Object.<string,*>} Plain object
     */
    CommodityCreateRequest.toObject = function toObject(message, options) {
        if (!options)
            options = {};
        var object = {};
        if (options.defaults) {
            object.credential = "";
            object.commodityName = "";
            object.detail = "";
            object.producer = "";
        }
        if (message.credential != null && message.hasOwnProperty("credential"))
            object.credential = message.credential;
        if (message.commodityName != null && message.hasOwnProperty("commodityName"))
            object.commodityName = message.commodityName;
        if (message.detail != null && message.hasOwnProperty("detail"))
            object.detail = message.detail;
        if (message.producer != null && message.hasOwnProperty("producer"))
            object.producer = message.producer;
        return object;
    };

    /**
     * Converts this CommodityCreateRequest to JSON.
     * @function toJSON
     * @memberof CommodityCreateRequest
     * @instance
     * @returns {Object.<string,*>} JSON object
     */
    CommodityCreateRequest.prototype.toJSON = function toJSON() {
        return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
    };

    /**
     * Gets the default type url for CommodityCreateRequest
     * @function getTypeUrl
     * @memberof CommodityCreateRequest
     * @static
     * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
     * @returns {string} The default type url
     */
    CommodityCreateRequest.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
        if (typeUrlPrefix === undefined) {
            typeUrlPrefix = "type.googleapis.com";
        }
        return typeUrlPrefix + "/CommodityCreateRequest";
    };

    return CommodityCreateRequest;
})();

$root.CommodityCreateResponse = (function() {

    /**
     * Properties of a CommodityCreateResponse.
     * @exports ICommodityCreateResponse
     * @interface ICommodityCreateResponse
     * @property {string|null} [commodityKey] CommodityCreateResponse commodityKey
     */

    /**
     * Constructs a new CommodityCreateResponse.
     * @exports CommodityCreateResponse
     * @classdesc Represents a CommodityCreateResponse.
     * @implements ICommodityCreateResponse
     * @constructor
     * @param {ICommodityCreateResponse=} [properties] Properties to set
     */
    function CommodityCreateResponse(properties) {
        if (properties)
            for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                if (properties[keys[i]] != null)
                    this[keys[i]] = properties[keys[i]];
    }

    /**
     * CommodityCreateResponse commodityKey.
     * @member {string} commodityKey
     * @memberof CommodityCreateResponse
     * @instance
     */
    CommodityCreateResponse.prototype.commodityKey = "";

    /**
     * Creates a new CommodityCreateResponse instance using the specified properties.
     * @function create
     * @memberof CommodityCreateResponse
     * @static
     * @param {ICommodityCreateResponse=} [properties] Properties to set
     * @returns {CommodityCreateResponse} CommodityCreateResponse instance
     */
    CommodityCreateResponse.create = function create(properties) {
        return new CommodityCreateResponse(properties);
    };

    /**
     * Encodes the specified CommodityCreateResponse message. Does not implicitly {@link CommodityCreateResponse.verify|verify} messages.
     * @function encode
     * @memberof CommodityCreateResponse
     * @static
     * @param {ICommodityCreateResponse} message CommodityCreateResponse message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    CommodityCreateResponse.encode = function encode(message, writer) {
        if (!writer)
            writer = $Writer.create();
        if (message.commodityKey != null && Object.hasOwnProperty.call(message, "commodityKey"))
            writer.uint32(/* id 1, wireType 2 =*/10).string(message.commodityKey);
        return writer;
    };

    /**
     * Encodes the specified CommodityCreateResponse message, length delimited. Does not implicitly {@link CommodityCreateResponse.verify|verify} messages.
     * @function encodeDelimited
     * @memberof CommodityCreateResponse
     * @static
     * @param {ICommodityCreateResponse} message CommodityCreateResponse message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    CommodityCreateResponse.encodeDelimited = function encodeDelimited(message, writer) {
        return this.encode(message, writer).ldelim();
    };

    /**
     * Decodes a CommodityCreateResponse message from the specified reader or buffer.
     * @function decode
     * @memberof CommodityCreateResponse
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @param {number} [length] Message length if known beforehand
     * @returns {CommodityCreateResponse} CommodityCreateResponse
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    CommodityCreateResponse.decode = function decode(reader, length, error) {
        if (!(reader instanceof $Reader))
            reader = $Reader.create(reader);
        var end = length === undefined ? reader.len : reader.pos + length, message = new $root.CommodityCreateResponse();
        while (reader.pos < end) {
            var tag = reader.uint32();
            if (tag === error)
                break;
            switch (tag >>> 3) {
            case 1: {
                    message.commodityKey = reader.string();
                    break;
                }
            default:
                reader.skipType(tag & 7);
                break;
            }
        }
        return message;
    };

    /**
     * Decodes a CommodityCreateResponse message from the specified reader or buffer, length delimited.
     * @function decodeDelimited
     * @memberof CommodityCreateResponse
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @returns {CommodityCreateResponse} CommodityCreateResponse
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    CommodityCreateResponse.decodeDelimited = function decodeDelimited(reader) {
        if (!(reader instanceof $Reader))
            reader = new $Reader(reader);
        return this.decode(reader, reader.uint32());
    };

    /**
     * Verifies a CommodityCreateResponse message.
     * @function verify
     * @memberof CommodityCreateResponse
     * @static
     * @param {Object.<string,*>} message Plain object to verify
     * @returns {string|null} `null` if valid, otherwise the reason why it is not
     */
    CommodityCreateResponse.verify = function verify(message) {
        if (typeof message !== "object" || message === null)
            return "object expected";
        if (message.commodityKey != null && message.hasOwnProperty("commodityKey"))
            if (!$util.isString(message.commodityKey))
                return "commodityKey: string expected";
        return null;
    };

    /**
     * Creates a CommodityCreateResponse message from a plain object. Also converts values to their respective internal types.
     * @function fromObject
     * @memberof CommodityCreateResponse
     * @static
     * @param {Object.<string,*>} object Plain object
     * @returns {CommodityCreateResponse} CommodityCreateResponse
     */
    CommodityCreateResponse.fromObject = function fromObject(object) {
        if (object instanceof $root.CommodityCreateResponse)
            return object;
        var message = new $root.CommodityCreateResponse();
        if (object.commodityKey != null)
            message.commodityKey = String(object.commodityKey);
        return message;
    };

    /**
     * Creates a plain object from a CommodityCreateResponse message. Also converts values to other types if specified.
     * @function toObject
     * @memberof CommodityCreateResponse
     * @static
     * @param {CommodityCreateResponse} message CommodityCreateResponse
     * @param {$protobuf.IConversionOptions} [options] Conversion options
     * @returns {Object.<string,*>} Plain object
     */
    CommodityCreateResponse.toObject = function toObject(message, options) {
        if (!options)
            options = {};
        var object = {};
        if (options.defaults)
            object.commodityKey = "";
        if (message.commodityKey != null && message.hasOwnProperty("commodityKey"))
            object.commodityKey = message.commodityKey;
        return object;
    };

    /**
     * Converts this CommodityCreateResponse to JSON.
     * @function toJSON
     * @memberof CommodityCreateResponse
     * @instance
     * @returns {Object.<string,*>} JSON object
     */
    CommodityCreateResponse.prototype.toJSON = function toJSON() {
        return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
    };

    /**
     * Gets the default type url for CommodityCreateResponse
     * @function getTypeUrl
     * @memberof CommodityCreateResponse
     * @static
     * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
     * @returns {string} The default type url
     */
    CommodityCreateResponse.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
        if (typeUrlPrefix === undefined) {
            typeUrlPrefix = "type.googleapis.com";
        }
        return typeUrlPrefix + "/CommodityCreateResponse";
    };

    return CommodityCreateResponse;
})();

/**
 * ModifyOperation enum.
 * @exports ModifyOperation
 * @enum {number}
 * @property {number} OP_ADD=0 OP_ADD value
 * @property {number} OP_REMOVE=1 OP_REMOVE value
 * @property {number} OP_MODIFY=2 OP_MODIFY value
 */
$root.ModifyOperation = (function() {
    var valuesById = {}, values = Object.create(valuesById);
    values[valuesById[0] = "OP_ADD"] = 0;
    values[valuesById[1] = "OP_REMOVE"] = 1;
    values[valuesById[2] = "OP_MODIFY"] = 2;
    return values;
})();

$root.CommoditySpecModifyInfo = (function() {

    /**
     * Properties of a CommoditySpecModifyInfo.
     * @exports ICommoditySpecModifyInfo
     * @interface ICommoditySpecModifyInfo
     * @property {string|null} [specName] CommoditySpecModifyInfo specName
     * @property {string|null} [specKey] CommoditySpecModifyInfo specKey
     * @property {IDecimal|null} [basePrice] CommoditySpecModifyInfo basePrice
     * @property {IDecimal|null} [cost] CommoditySpecModifyInfo cost
     * @property {number|null} [stock] CommoditySpecModifyInfo stock
     * @property {ModifyOperation|null} [operation] CommoditySpecModifyInfo operation
     */

    /**
     * Constructs a new CommoditySpecModifyInfo.
     * @exports CommoditySpecModifyInfo
     * @classdesc Represents a CommoditySpecModifyInfo.
     * @implements ICommoditySpecModifyInfo
     * @constructor
     * @param {ICommoditySpecModifyInfo=} [properties] Properties to set
     */
    function CommoditySpecModifyInfo(properties) {
        if (properties)
            for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                if (properties[keys[i]] != null)
                    this[keys[i]] = properties[keys[i]];
    }

    /**
     * CommoditySpecModifyInfo specName.
     * @member {string} specName
     * @memberof CommoditySpecModifyInfo
     * @instance
     */
    CommoditySpecModifyInfo.prototype.specName = "";

    /**
     * CommoditySpecModifyInfo specKey.
     * @member {string} specKey
     * @memberof CommoditySpecModifyInfo
     * @instance
     */
    CommoditySpecModifyInfo.prototype.specKey = "";

    /**
     * CommoditySpecModifyInfo basePrice.
     * @member {IDecimal|null|undefined} basePrice
     * @memberof CommoditySpecModifyInfo
     * @instance
     */
    CommoditySpecModifyInfo.prototype.basePrice = null;

    /**
     * CommoditySpecModifyInfo cost.
     * @member {IDecimal|null|undefined} cost
     * @memberof CommoditySpecModifyInfo
     * @instance
     */
    CommoditySpecModifyInfo.prototype.cost = null;

    /**
     * CommoditySpecModifyInfo stock.
     * @member {number} stock
     * @memberof CommoditySpecModifyInfo
     * @instance
     */
    CommoditySpecModifyInfo.prototype.stock = 0;

    /**
     * CommoditySpecModifyInfo operation.
     * @member {ModifyOperation} operation
     * @memberof CommoditySpecModifyInfo
     * @instance
     */
    CommoditySpecModifyInfo.prototype.operation = 0;

    /**
     * Creates a new CommoditySpecModifyInfo instance using the specified properties.
     * @function create
     * @memberof CommoditySpecModifyInfo
     * @static
     * @param {ICommoditySpecModifyInfo=} [properties] Properties to set
     * @returns {CommoditySpecModifyInfo} CommoditySpecModifyInfo instance
     */
    CommoditySpecModifyInfo.create = function create(properties) {
        return new CommoditySpecModifyInfo(properties);
    };

    /**
     * Encodes the specified CommoditySpecModifyInfo message. Does not implicitly {@link CommoditySpecModifyInfo.verify|verify} messages.
     * @function encode
     * @memberof CommoditySpecModifyInfo
     * @static
     * @param {ICommoditySpecModifyInfo} message CommoditySpecModifyInfo message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    CommoditySpecModifyInfo.encode = function encode(message, writer) {
        if (!writer)
            writer = $Writer.create();
        if (message.specName != null && Object.hasOwnProperty.call(message, "specName"))
            writer.uint32(/* id 1, wireType 2 =*/10).string(message.specName);
        if (message.specKey != null && Object.hasOwnProperty.call(message, "specKey"))
            writer.uint32(/* id 2, wireType 2 =*/18).string(message.specKey);
        if (message.basePrice != null && Object.hasOwnProperty.call(message, "basePrice"))
            $root.Decimal.encode(message.basePrice, writer.uint32(/* id 3, wireType 2 =*/26).fork()).ldelim();
        if (message.cost != null && Object.hasOwnProperty.call(message, "cost"))
            $root.Decimal.encode(message.cost, writer.uint32(/* id 4, wireType 2 =*/34).fork()).ldelim();
        if (message.stock != null && Object.hasOwnProperty.call(message, "stock"))
            writer.uint32(/* id 5, wireType 0 =*/40).uint32(message.stock);
        if (message.operation != null && Object.hasOwnProperty.call(message, "operation"))
            writer.uint32(/* id 6, wireType 0 =*/48).int32(message.operation);
        return writer;
    };

    /**
     * Encodes the specified CommoditySpecModifyInfo message, length delimited. Does not implicitly {@link CommoditySpecModifyInfo.verify|verify} messages.
     * @function encodeDelimited
     * @memberof CommoditySpecModifyInfo
     * @static
     * @param {ICommoditySpecModifyInfo} message CommoditySpecModifyInfo message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    CommoditySpecModifyInfo.encodeDelimited = function encodeDelimited(message, writer) {
        return this.encode(message, writer).ldelim();
    };

    /**
     * Decodes a CommoditySpecModifyInfo message from the specified reader or buffer.
     * @function decode
     * @memberof CommoditySpecModifyInfo
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @param {number} [length] Message length if known beforehand
     * @returns {CommoditySpecModifyInfo} CommoditySpecModifyInfo
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    CommoditySpecModifyInfo.decode = function decode(reader, length, error) {
        if (!(reader instanceof $Reader))
            reader = $Reader.create(reader);
        var end = length === undefined ? reader.len : reader.pos + length, message = new $root.CommoditySpecModifyInfo();
        while (reader.pos < end) {
            var tag = reader.uint32();
            if (tag === error)
                break;
            switch (tag >>> 3) {
            case 1: {
                    message.specName = reader.string();
                    break;
                }
            case 2: {
                    message.specKey = reader.string();
                    break;
                }
            case 3: {
                    message.basePrice = $root.Decimal.decode(reader, reader.uint32());
                    break;
                }
            case 4: {
                    message.cost = $root.Decimal.decode(reader, reader.uint32());
                    break;
                }
            case 5: {
                    message.stock = reader.uint32();
                    break;
                }
            case 6: {
                    message.operation = reader.int32();
                    break;
                }
            default:
                reader.skipType(tag & 7);
                break;
            }
        }
        return message;
    };

    /**
     * Decodes a CommoditySpecModifyInfo message from the specified reader or buffer, length delimited.
     * @function decodeDelimited
     * @memberof CommoditySpecModifyInfo
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @returns {CommoditySpecModifyInfo} CommoditySpecModifyInfo
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    CommoditySpecModifyInfo.decodeDelimited = function decodeDelimited(reader) {
        if (!(reader instanceof $Reader))
            reader = new $Reader(reader);
        return this.decode(reader, reader.uint32());
    };

    /**
     * Verifies a CommoditySpecModifyInfo message.
     * @function verify
     * @memberof CommoditySpecModifyInfo
     * @static
     * @param {Object.<string,*>} message Plain object to verify
     * @returns {string|null} `null` if valid, otherwise the reason why it is not
     */
    CommoditySpecModifyInfo.verify = function verify(message) {
        if (typeof message !== "object" || message === null)
            return "object expected";
        if (message.specName != null && message.hasOwnProperty("specName"))
            if (!$util.isString(message.specName))
                return "specName: string expected";
        if (message.specKey != null && message.hasOwnProperty("specKey"))
            if (!$util.isString(message.specKey))
                return "specKey: string expected";
        if (message.basePrice != null && message.hasOwnProperty("basePrice")) {
            var error = $root.Decimal.verify(message.basePrice);
            if (error)
                return "basePrice." + error;
        }
        if (message.cost != null && message.hasOwnProperty("cost")) {
            var error = $root.Decimal.verify(message.cost);
            if (error)
                return "cost." + error;
        }
        if (message.stock != null && message.hasOwnProperty("stock"))
            if (!$util.isInteger(message.stock))
                return "stock: integer expected";
        if (message.operation != null && message.hasOwnProperty("operation"))
            switch (message.operation) {
            default:
                return "operation: enum value expected";
            case 0:
            case 1:
            case 2:
                break;
            }
        return null;
    };

    /**
     * Creates a CommoditySpecModifyInfo message from a plain object. Also converts values to their respective internal types.
     * @function fromObject
     * @memberof CommoditySpecModifyInfo
     * @static
     * @param {Object.<string,*>} object Plain object
     * @returns {CommoditySpecModifyInfo} CommoditySpecModifyInfo
     */
    CommoditySpecModifyInfo.fromObject = function fromObject(object) {
        if (object instanceof $root.CommoditySpecModifyInfo)
            return object;
        var message = new $root.CommoditySpecModifyInfo();
        if (object.specName != null)
            message.specName = String(object.specName);
        if (object.specKey != null)
            message.specKey = String(object.specKey);
        if (object.basePrice != null) {
            if (typeof object.basePrice !== "object")
                throw TypeError(".CommoditySpecModifyInfo.basePrice: object expected");
            message.basePrice = $root.Decimal.fromObject(object.basePrice);
        }
        if (object.cost != null) {
            if (typeof object.cost !== "object")
                throw TypeError(".CommoditySpecModifyInfo.cost: object expected");
            message.cost = $root.Decimal.fromObject(object.cost);
        }
        if (object.stock != null)
            message.stock = object.stock >>> 0;
        switch (object.operation) {
        default:
            if (typeof object.operation === "number") {
                message.operation = object.operation;
                break;
            }
            break;
        case "OP_ADD":
        case 0:
            message.operation = 0;
            break;
        case "OP_REMOVE":
        case 1:
            message.operation = 1;
            break;
        case "OP_MODIFY":
        case 2:
            message.operation = 2;
            break;
        }
        return message;
    };

    /**
     * Creates a plain object from a CommoditySpecModifyInfo message. Also converts values to other types if specified.
     * @function toObject
     * @memberof CommoditySpecModifyInfo
     * @static
     * @param {CommoditySpecModifyInfo} message CommoditySpecModifyInfo
     * @param {$protobuf.IConversionOptions} [options] Conversion options
     * @returns {Object.<string,*>} Plain object
     */
    CommoditySpecModifyInfo.toObject = function toObject(message, options) {
        if (!options)
            options = {};
        var object = {};
        if (options.defaults) {
            object.specName = "";
            object.specKey = "";
            object.basePrice = null;
            object.cost = null;
            object.stock = 0;
            object.operation = options.enums === String ? "OP_ADD" : 0;
        }
        if (message.specName != null && message.hasOwnProperty("specName"))
            object.specName = message.specName;
        if (message.specKey != null && message.hasOwnProperty("specKey"))
            object.specKey = message.specKey;
        if (message.basePrice != null && message.hasOwnProperty("basePrice"))
            object.basePrice = $root.Decimal.toObject(message.basePrice, options);
        if (message.cost != null && message.hasOwnProperty("cost"))
            object.cost = $root.Decimal.toObject(message.cost, options);
        if (message.stock != null && message.hasOwnProperty("stock"))
            object.stock = message.stock;
        if (message.operation != null && message.hasOwnProperty("operation"))
            object.operation = options.enums === String ? $root.ModifyOperation[message.operation] === undefined ? message.operation : $root.ModifyOperation[message.operation] : message.operation;
        return object;
    };

    /**
     * Converts this CommoditySpecModifyInfo to JSON.
     * @function toJSON
     * @memberof CommoditySpecModifyInfo
     * @instance
     * @returns {Object.<string,*>} JSON object
     */
    CommoditySpecModifyInfo.prototype.toJSON = function toJSON() {
        return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
    };

    /**
     * Gets the default type url for CommoditySpecModifyInfo
     * @function getTypeUrl
     * @memberof CommoditySpecModifyInfo
     * @static
     * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
     * @returns {string} The default type url
     */
    CommoditySpecModifyInfo.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
        if (typeUrlPrefix === undefined) {
            typeUrlPrefix = "type.googleapis.com";
        }
        return typeUrlPrefix + "/CommoditySpecModifyInfo";
    };

    return CommoditySpecModifyInfo;
})();

$root.CommoditySpecModifyRequest = (function() {

    /**
     * Properties of a CommoditySpecModifyRequest.
     * @exports ICommoditySpecModifyRequest
     * @interface ICommoditySpecModifyRequest
     * @property {string|null} [credential] CommoditySpecModifyRequest credential
     * @property {string|null} [commodityKey] CommoditySpecModifyRequest commodityKey
     * @property {Array.<ICommoditySpecModifyInfo>|null} [specs] CommoditySpecModifyRequest specs
     */

    /**
     * Constructs a new CommoditySpecModifyRequest.
     * @exports CommoditySpecModifyRequest
     * @classdesc Represents a CommoditySpecModifyRequest.
     * @implements ICommoditySpecModifyRequest
     * @constructor
     * @param {ICommoditySpecModifyRequest=} [properties] Properties to set
     */
    function CommoditySpecModifyRequest(properties) {
        this.specs = [];
        if (properties)
            for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                if (properties[keys[i]] != null)
                    this[keys[i]] = properties[keys[i]];
    }

    /**
     * CommoditySpecModifyRequest credential.
     * @member {string} credential
     * @memberof CommoditySpecModifyRequest
     * @instance
     */
    CommoditySpecModifyRequest.prototype.credential = "";

    /**
     * CommoditySpecModifyRequest commodityKey.
     * @member {string} commodityKey
     * @memberof CommoditySpecModifyRequest
     * @instance
     */
    CommoditySpecModifyRequest.prototype.commodityKey = "";

    /**
     * CommoditySpecModifyRequest specs.
     * @member {Array.<ICommoditySpecModifyInfo>} specs
     * @memberof CommoditySpecModifyRequest
     * @instance
     */
    CommoditySpecModifyRequest.prototype.specs = $util.emptyArray;

    /**
     * Creates a new CommoditySpecModifyRequest instance using the specified properties.
     * @function create
     * @memberof CommoditySpecModifyRequest
     * @static
     * @param {ICommoditySpecModifyRequest=} [properties] Properties to set
     * @returns {CommoditySpecModifyRequest} CommoditySpecModifyRequest instance
     */
    CommoditySpecModifyRequest.create = function create(properties) {
        return new CommoditySpecModifyRequest(properties);
    };

    /**
     * Encodes the specified CommoditySpecModifyRequest message. Does not implicitly {@link CommoditySpecModifyRequest.verify|verify} messages.
     * @function encode
     * @memberof CommoditySpecModifyRequest
     * @static
     * @param {ICommoditySpecModifyRequest} message CommoditySpecModifyRequest message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    CommoditySpecModifyRequest.encode = function encode(message, writer) {
        if (!writer)
            writer = $Writer.create();
        if (message.credential != null && Object.hasOwnProperty.call(message, "credential"))
            writer.uint32(/* id 1, wireType 2 =*/10).string(message.credential);
        if (message.commodityKey != null && Object.hasOwnProperty.call(message, "commodityKey"))
            writer.uint32(/* id 2, wireType 2 =*/18).string(message.commodityKey);
        if (message.specs != null && message.specs.length)
            for (var i = 0; i < message.specs.length; ++i)
                $root.CommoditySpecModifyInfo.encode(message.specs[i], writer.uint32(/* id 3, wireType 2 =*/26).fork()).ldelim();
        return writer;
    };

    /**
     * Encodes the specified CommoditySpecModifyRequest message, length delimited. Does not implicitly {@link CommoditySpecModifyRequest.verify|verify} messages.
     * @function encodeDelimited
     * @memberof CommoditySpecModifyRequest
     * @static
     * @param {ICommoditySpecModifyRequest} message CommoditySpecModifyRequest message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    CommoditySpecModifyRequest.encodeDelimited = function encodeDelimited(message, writer) {
        return this.encode(message, writer).ldelim();
    };

    /**
     * Decodes a CommoditySpecModifyRequest message from the specified reader or buffer.
     * @function decode
     * @memberof CommoditySpecModifyRequest
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @param {number} [length] Message length if known beforehand
     * @returns {CommoditySpecModifyRequest} CommoditySpecModifyRequest
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    CommoditySpecModifyRequest.decode = function decode(reader, length, error) {
        if (!(reader instanceof $Reader))
            reader = $Reader.create(reader);
        var end = length === undefined ? reader.len : reader.pos + length, message = new $root.CommoditySpecModifyRequest();
        while (reader.pos < end) {
            var tag = reader.uint32();
            if (tag === error)
                break;
            switch (tag >>> 3) {
            case 1: {
                    message.credential = reader.string();
                    break;
                }
            case 2: {
                    message.commodityKey = reader.string();
                    break;
                }
            case 3: {
                    if (!(message.specs && message.specs.length))
                        message.specs = [];
                    message.specs.push($root.CommoditySpecModifyInfo.decode(reader, reader.uint32()));
                    break;
                }
            default:
                reader.skipType(tag & 7);
                break;
            }
        }
        return message;
    };

    /**
     * Decodes a CommoditySpecModifyRequest message from the specified reader or buffer, length delimited.
     * @function decodeDelimited
     * @memberof CommoditySpecModifyRequest
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @returns {CommoditySpecModifyRequest} CommoditySpecModifyRequest
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    CommoditySpecModifyRequest.decodeDelimited = function decodeDelimited(reader) {
        if (!(reader instanceof $Reader))
            reader = new $Reader(reader);
        return this.decode(reader, reader.uint32());
    };

    /**
     * Verifies a CommoditySpecModifyRequest message.
     * @function verify
     * @memberof CommoditySpecModifyRequest
     * @static
     * @param {Object.<string,*>} message Plain object to verify
     * @returns {string|null} `null` if valid, otherwise the reason why it is not
     */
    CommoditySpecModifyRequest.verify = function verify(message) {
        if (typeof message !== "object" || message === null)
            return "object expected";
        if (message.credential != null && message.hasOwnProperty("credential"))
            if (!$util.isString(message.credential))
                return "credential: string expected";
        if (message.commodityKey != null && message.hasOwnProperty("commodityKey"))
            if (!$util.isString(message.commodityKey))
                return "commodityKey: string expected";
        if (message.specs != null && message.hasOwnProperty("specs")) {
            if (!Array.isArray(message.specs))
                return "specs: array expected";
            for (var i = 0; i < message.specs.length; ++i) {
                var error = $root.CommoditySpecModifyInfo.verify(message.specs[i]);
                if (error)
                    return "specs." + error;
            }
        }
        return null;
    };

    /**
     * Creates a CommoditySpecModifyRequest message from a plain object. Also converts values to their respective internal types.
     * @function fromObject
     * @memberof CommoditySpecModifyRequest
     * @static
     * @param {Object.<string,*>} object Plain object
     * @returns {CommoditySpecModifyRequest} CommoditySpecModifyRequest
     */
    CommoditySpecModifyRequest.fromObject = function fromObject(object) {
        if (object instanceof $root.CommoditySpecModifyRequest)
            return object;
        var message = new $root.CommoditySpecModifyRequest();
        if (object.credential != null)
            message.credential = String(object.credential);
        if (object.commodityKey != null)
            message.commodityKey = String(object.commodityKey);
        if (object.specs) {
            if (!Array.isArray(object.specs))
                throw TypeError(".CommoditySpecModifyRequest.specs: array expected");
            message.specs = [];
            for (var i = 0; i < object.specs.length; ++i) {
                if (typeof object.specs[i] !== "object")
                    throw TypeError(".CommoditySpecModifyRequest.specs: object expected");
                message.specs[i] = $root.CommoditySpecModifyInfo.fromObject(object.specs[i]);
            }
        }
        return message;
    };

    /**
     * Creates a plain object from a CommoditySpecModifyRequest message. Also converts values to other types if specified.
     * @function toObject
     * @memberof CommoditySpecModifyRequest
     * @static
     * @param {CommoditySpecModifyRequest} message CommoditySpecModifyRequest
     * @param {$protobuf.IConversionOptions} [options] Conversion options
     * @returns {Object.<string,*>} Plain object
     */
    CommoditySpecModifyRequest.toObject = function toObject(message, options) {
        if (!options)
            options = {};
        var object = {};
        if (options.arrays || options.defaults)
            object.specs = [];
        if (options.defaults) {
            object.credential = "";
            object.commodityKey = "";
        }
        if (message.credential != null && message.hasOwnProperty("credential"))
            object.credential = message.credential;
        if (message.commodityKey != null && message.hasOwnProperty("commodityKey"))
            object.commodityKey = message.commodityKey;
        if (message.specs && message.specs.length) {
            object.specs = [];
            for (var j = 0; j < message.specs.length; ++j)
                object.specs[j] = $root.CommoditySpecModifyInfo.toObject(message.specs[j], options);
        }
        return object;
    };

    /**
     * Converts this CommoditySpecModifyRequest to JSON.
     * @function toJSON
     * @memberof CommoditySpecModifyRequest
     * @instance
     * @returns {Object.<string,*>} JSON object
     */
    CommoditySpecModifyRequest.prototype.toJSON = function toJSON() {
        return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
    };

    /**
     * Gets the default type url for CommoditySpecModifyRequest
     * @function getTypeUrl
     * @memberof CommoditySpecModifyRequest
     * @static
     * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
     * @returns {string} The default type url
     */
    CommoditySpecModifyRequest.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
        if (typeUrlPrefix === undefined) {
            typeUrlPrefix = "type.googleapis.com";
        }
        return typeUrlPrefix + "/CommoditySpecModifyRequest";
    };

    return CommoditySpecModifyRequest;
})();

$root.CommodityCategoryModifyInfo = (function() {

    /**
     * Properties of a CommodityCategoryModifyInfo.
     * @exports ICommodityCategoryModifyInfo
     * @interface ICommodityCategoryModifyInfo
     * @property {string|null} [categoryKey] CommodityCategoryModifyInfo categoryKey
     * @property {ModifyOperation|null} [operation] CommodityCategoryModifyInfo operation
     */

    /**
     * Constructs a new CommodityCategoryModifyInfo.
     * @exports CommodityCategoryModifyInfo
     * @classdesc Represents a CommodityCategoryModifyInfo.
     * @implements ICommodityCategoryModifyInfo
     * @constructor
     * @param {ICommodityCategoryModifyInfo=} [properties] Properties to set
     */
    function CommodityCategoryModifyInfo(properties) {
        if (properties)
            for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                if (properties[keys[i]] != null)
                    this[keys[i]] = properties[keys[i]];
    }

    /**
     * CommodityCategoryModifyInfo categoryKey.
     * @member {string} categoryKey
     * @memberof CommodityCategoryModifyInfo
     * @instance
     */
    CommodityCategoryModifyInfo.prototype.categoryKey = "";

    /**
     * CommodityCategoryModifyInfo operation.
     * @member {ModifyOperation} operation
     * @memberof CommodityCategoryModifyInfo
     * @instance
     */
    CommodityCategoryModifyInfo.prototype.operation = 0;

    /**
     * Creates a new CommodityCategoryModifyInfo instance using the specified properties.
     * @function create
     * @memberof CommodityCategoryModifyInfo
     * @static
     * @param {ICommodityCategoryModifyInfo=} [properties] Properties to set
     * @returns {CommodityCategoryModifyInfo} CommodityCategoryModifyInfo instance
     */
    CommodityCategoryModifyInfo.create = function create(properties) {
        return new CommodityCategoryModifyInfo(properties);
    };

    /**
     * Encodes the specified CommodityCategoryModifyInfo message. Does not implicitly {@link CommodityCategoryModifyInfo.verify|verify} messages.
     * @function encode
     * @memberof CommodityCategoryModifyInfo
     * @static
     * @param {ICommodityCategoryModifyInfo} message CommodityCategoryModifyInfo message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    CommodityCategoryModifyInfo.encode = function encode(message, writer) {
        if (!writer)
            writer = $Writer.create();
        if (message.categoryKey != null && Object.hasOwnProperty.call(message, "categoryKey"))
            writer.uint32(/* id 1, wireType 2 =*/10).string(message.categoryKey);
        if (message.operation != null && Object.hasOwnProperty.call(message, "operation"))
            writer.uint32(/* id 2, wireType 0 =*/16).int32(message.operation);
        return writer;
    };

    /**
     * Encodes the specified CommodityCategoryModifyInfo message, length delimited. Does not implicitly {@link CommodityCategoryModifyInfo.verify|verify} messages.
     * @function encodeDelimited
     * @memberof CommodityCategoryModifyInfo
     * @static
     * @param {ICommodityCategoryModifyInfo} message CommodityCategoryModifyInfo message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    CommodityCategoryModifyInfo.encodeDelimited = function encodeDelimited(message, writer) {
        return this.encode(message, writer).ldelim();
    };

    /**
     * Decodes a CommodityCategoryModifyInfo message from the specified reader or buffer.
     * @function decode
     * @memberof CommodityCategoryModifyInfo
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @param {number} [length] Message length if known beforehand
     * @returns {CommodityCategoryModifyInfo} CommodityCategoryModifyInfo
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    CommodityCategoryModifyInfo.decode = function decode(reader, length, error) {
        if (!(reader instanceof $Reader))
            reader = $Reader.create(reader);
        var end = length === undefined ? reader.len : reader.pos + length, message = new $root.CommodityCategoryModifyInfo();
        while (reader.pos < end) {
            var tag = reader.uint32();
            if (tag === error)
                break;
            switch (tag >>> 3) {
            case 1: {
                    message.categoryKey = reader.string();
                    break;
                }
            case 2: {
                    message.operation = reader.int32();
                    break;
                }
            default:
                reader.skipType(tag & 7);
                break;
            }
        }
        return message;
    };

    /**
     * Decodes a CommodityCategoryModifyInfo message from the specified reader or buffer, length delimited.
     * @function decodeDelimited
     * @memberof CommodityCategoryModifyInfo
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @returns {CommodityCategoryModifyInfo} CommodityCategoryModifyInfo
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    CommodityCategoryModifyInfo.decodeDelimited = function decodeDelimited(reader) {
        if (!(reader instanceof $Reader))
            reader = new $Reader(reader);
        return this.decode(reader, reader.uint32());
    };

    /**
     * Verifies a CommodityCategoryModifyInfo message.
     * @function verify
     * @memberof CommodityCategoryModifyInfo
     * @static
     * @param {Object.<string,*>} message Plain object to verify
     * @returns {string|null} `null` if valid, otherwise the reason why it is not
     */
    CommodityCategoryModifyInfo.verify = function verify(message) {
        if (typeof message !== "object" || message === null)
            return "object expected";
        if (message.categoryKey != null && message.hasOwnProperty("categoryKey"))
            if (!$util.isString(message.categoryKey))
                return "categoryKey: string expected";
        if (message.operation != null && message.hasOwnProperty("operation"))
            switch (message.operation) {
            default:
                return "operation: enum value expected";
            case 0:
            case 1:
            case 2:
                break;
            }
        return null;
    };

    /**
     * Creates a CommodityCategoryModifyInfo message from a plain object. Also converts values to their respective internal types.
     * @function fromObject
     * @memberof CommodityCategoryModifyInfo
     * @static
     * @param {Object.<string,*>} object Plain object
     * @returns {CommodityCategoryModifyInfo} CommodityCategoryModifyInfo
     */
    CommodityCategoryModifyInfo.fromObject = function fromObject(object) {
        if (object instanceof $root.CommodityCategoryModifyInfo)
            return object;
        var message = new $root.CommodityCategoryModifyInfo();
        if (object.categoryKey != null)
            message.categoryKey = String(object.categoryKey);
        switch (object.operation) {
        default:
            if (typeof object.operation === "number") {
                message.operation = object.operation;
                break;
            }
            break;
        case "OP_ADD":
        case 0:
            message.operation = 0;
            break;
        case "OP_REMOVE":
        case 1:
            message.operation = 1;
            break;
        case "OP_MODIFY":
        case 2:
            message.operation = 2;
            break;
        }
        return message;
    };

    /**
     * Creates a plain object from a CommodityCategoryModifyInfo message. Also converts values to other types if specified.
     * @function toObject
     * @memberof CommodityCategoryModifyInfo
     * @static
     * @param {CommodityCategoryModifyInfo} message CommodityCategoryModifyInfo
     * @param {$protobuf.IConversionOptions} [options] Conversion options
     * @returns {Object.<string,*>} Plain object
     */
    CommodityCategoryModifyInfo.toObject = function toObject(message, options) {
        if (!options)
            options = {};
        var object = {};
        if (options.defaults) {
            object.categoryKey = "";
            object.operation = options.enums === String ? "OP_ADD" : 0;
        }
        if (message.categoryKey != null && message.hasOwnProperty("categoryKey"))
            object.categoryKey = message.categoryKey;
        if (message.operation != null && message.hasOwnProperty("operation"))
            object.operation = options.enums === String ? $root.ModifyOperation[message.operation] === undefined ? message.operation : $root.ModifyOperation[message.operation] : message.operation;
        return object;
    };

    /**
     * Converts this CommodityCategoryModifyInfo to JSON.
     * @function toJSON
     * @memberof CommodityCategoryModifyInfo
     * @instance
     * @returns {Object.<string,*>} JSON object
     */
    CommodityCategoryModifyInfo.prototype.toJSON = function toJSON() {
        return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
    };

    /**
     * Gets the default type url for CommodityCategoryModifyInfo
     * @function getTypeUrl
     * @memberof CommodityCategoryModifyInfo
     * @static
     * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
     * @returns {string} The default type url
     */
    CommodityCategoryModifyInfo.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
        if (typeUrlPrefix === undefined) {
            typeUrlPrefix = "type.googleapis.com";
        }
        return typeUrlPrefix + "/CommodityCategoryModifyInfo";
    };

    return CommodityCategoryModifyInfo;
})();

$root.CommodityCategoryModifyRequest = (function() {

    /**
     * Properties of a CommodityCategoryModifyRequest.
     * @exports ICommodityCategoryModifyRequest
     * @interface ICommodityCategoryModifyRequest
     * @property {string|null} [credential] CommodityCategoryModifyRequest credential
     * @property {string|null} [commodityKey] CommodityCategoryModifyRequest commodityKey
     * @property {Array.<ICommodityCategoryModifyInfo>|null} [modifications] CommodityCategoryModifyRequest modifications
     */

    /**
     * Constructs a new CommodityCategoryModifyRequest.
     * @exports CommodityCategoryModifyRequest
     * @classdesc Represents a CommodityCategoryModifyRequest.
     * @implements ICommodityCategoryModifyRequest
     * @constructor
     * @param {ICommodityCategoryModifyRequest=} [properties] Properties to set
     */
    function CommodityCategoryModifyRequest(properties) {
        this.modifications = [];
        if (properties)
            for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                if (properties[keys[i]] != null)
                    this[keys[i]] = properties[keys[i]];
    }

    /**
     * CommodityCategoryModifyRequest credential.
     * @member {string} credential
     * @memberof CommodityCategoryModifyRequest
     * @instance
     */
    CommodityCategoryModifyRequest.prototype.credential = "";

    /**
     * CommodityCategoryModifyRequest commodityKey.
     * @member {string} commodityKey
     * @memberof CommodityCategoryModifyRequest
     * @instance
     */
    CommodityCategoryModifyRequest.prototype.commodityKey = "";

    /**
     * CommodityCategoryModifyRequest modifications.
     * @member {Array.<ICommodityCategoryModifyInfo>} modifications
     * @memberof CommodityCategoryModifyRequest
     * @instance
     */
    CommodityCategoryModifyRequest.prototype.modifications = $util.emptyArray;

    /**
     * Creates a new CommodityCategoryModifyRequest instance using the specified properties.
     * @function create
     * @memberof CommodityCategoryModifyRequest
     * @static
     * @param {ICommodityCategoryModifyRequest=} [properties] Properties to set
     * @returns {CommodityCategoryModifyRequest} CommodityCategoryModifyRequest instance
     */
    CommodityCategoryModifyRequest.create = function create(properties) {
        return new CommodityCategoryModifyRequest(properties);
    };

    /**
     * Encodes the specified CommodityCategoryModifyRequest message. Does not implicitly {@link CommodityCategoryModifyRequest.verify|verify} messages.
     * @function encode
     * @memberof CommodityCategoryModifyRequest
     * @static
     * @param {ICommodityCategoryModifyRequest} message CommodityCategoryModifyRequest message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    CommodityCategoryModifyRequest.encode = function encode(message, writer) {
        if (!writer)
            writer = $Writer.create();
        if (message.credential != null && Object.hasOwnProperty.call(message, "credential"))
            writer.uint32(/* id 1, wireType 2 =*/10).string(message.credential);
        if (message.commodityKey != null && Object.hasOwnProperty.call(message, "commodityKey"))
            writer.uint32(/* id 2, wireType 2 =*/18).string(message.commodityKey);
        if (message.modifications != null && message.modifications.length)
            for (var i = 0; i < message.modifications.length; ++i)
                $root.CommodityCategoryModifyInfo.encode(message.modifications[i], writer.uint32(/* id 3, wireType 2 =*/26).fork()).ldelim();
        return writer;
    };

    /**
     * Encodes the specified CommodityCategoryModifyRequest message, length delimited. Does not implicitly {@link CommodityCategoryModifyRequest.verify|verify} messages.
     * @function encodeDelimited
     * @memberof CommodityCategoryModifyRequest
     * @static
     * @param {ICommodityCategoryModifyRequest} message CommodityCategoryModifyRequest message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    CommodityCategoryModifyRequest.encodeDelimited = function encodeDelimited(message, writer) {
        return this.encode(message, writer).ldelim();
    };

    /**
     * Decodes a CommodityCategoryModifyRequest message from the specified reader or buffer.
     * @function decode
     * @memberof CommodityCategoryModifyRequest
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @param {number} [length] Message length if known beforehand
     * @returns {CommodityCategoryModifyRequest} CommodityCategoryModifyRequest
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    CommodityCategoryModifyRequest.decode = function decode(reader, length, error) {
        if (!(reader instanceof $Reader))
            reader = $Reader.create(reader);
        var end = length === undefined ? reader.len : reader.pos + length, message = new $root.CommodityCategoryModifyRequest();
        while (reader.pos < end) {
            var tag = reader.uint32();
            if (tag === error)
                break;
            switch (tag >>> 3) {
            case 1: {
                    message.credential = reader.string();
                    break;
                }
            case 2: {
                    message.commodityKey = reader.string();
                    break;
                }
            case 3: {
                    if (!(message.modifications && message.modifications.length))
                        message.modifications = [];
                    message.modifications.push($root.CommodityCategoryModifyInfo.decode(reader, reader.uint32()));
                    break;
                }
            default:
                reader.skipType(tag & 7);
                break;
            }
        }
        return message;
    };

    /**
     * Decodes a CommodityCategoryModifyRequest message from the specified reader or buffer, length delimited.
     * @function decodeDelimited
     * @memberof CommodityCategoryModifyRequest
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @returns {CommodityCategoryModifyRequest} CommodityCategoryModifyRequest
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    CommodityCategoryModifyRequest.decodeDelimited = function decodeDelimited(reader) {
        if (!(reader instanceof $Reader))
            reader = new $Reader(reader);
        return this.decode(reader, reader.uint32());
    };

    /**
     * Verifies a CommodityCategoryModifyRequest message.
     * @function verify
     * @memberof CommodityCategoryModifyRequest
     * @static
     * @param {Object.<string,*>} message Plain object to verify
     * @returns {string|null} `null` if valid, otherwise the reason why it is not
     */
    CommodityCategoryModifyRequest.verify = function verify(message) {
        if (typeof message !== "object" || message === null)
            return "object expected";
        if (message.credential != null && message.hasOwnProperty("credential"))
            if (!$util.isString(message.credential))
                return "credential: string expected";
        if (message.commodityKey != null && message.hasOwnProperty("commodityKey"))
            if (!$util.isString(message.commodityKey))
                return "commodityKey: string expected";
        if (message.modifications != null && message.hasOwnProperty("modifications")) {
            if (!Array.isArray(message.modifications))
                return "modifications: array expected";
            for (var i = 0; i < message.modifications.length; ++i) {
                var error = $root.CommodityCategoryModifyInfo.verify(message.modifications[i]);
                if (error)
                    return "modifications." + error;
            }
        }
        return null;
    };

    /**
     * Creates a CommodityCategoryModifyRequest message from a plain object. Also converts values to their respective internal types.
     * @function fromObject
     * @memberof CommodityCategoryModifyRequest
     * @static
     * @param {Object.<string,*>} object Plain object
     * @returns {CommodityCategoryModifyRequest} CommodityCategoryModifyRequest
     */
    CommodityCategoryModifyRequest.fromObject = function fromObject(object) {
        if (object instanceof $root.CommodityCategoryModifyRequest)
            return object;
        var message = new $root.CommodityCategoryModifyRequest();
        if (object.credential != null)
            message.credential = String(object.credential);
        if (object.commodityKey != null)
            message.commodityKey = String(object.commodityKey);
        if (object.modifications) {
            if (!Array.isArray(object.modifications))
                throw TypeError(".CommodityCategoryModifyRequest.modifications: array expected");
            message.modifications = [];
            for (var i = 0; i < object.modifications.length; ++i) {
                if (typeof object.modifications[i] !== "object")
                    throw TypeError(".CommodityCategoryModifyRequest.modifications: object expected");
                message.modifications[i] = $root.CommodityCategoryModifyInfo.fromObject(object.modifications[i]);
            }
        }
        return message;
    };

    /**
     * Creates a plain object from a CommodityCategoryModifyRequest message. Also converts values to other types if specified.
     * @function toObject
     * @memberof CommodityCategoryModifyRequest
     * @static
     * @param {CommodityCategoryModifyRequest} message CommodityCategoryModifyRequest
     * @param {$protobuf.IConversionOptions} [options] Conversion options
     * @returns {Object.<string,*>} Plain object
     */
    CommodityCategoryModifyRequest.toObject = function toObject(message, options) {
        if (!options)
            options = {};
        var object = {};
        if (options.arrays || options.defaults)
            object.modifications = [];
        if (options.defaults) {
            object.credential = "";
            object.commodityKey = "";
        }
        if (message.credential != null && message.hasOwnProperty("credential"))
            object.credential = message.credential;
        if (message.commodityKey != null && message.hasOwnProperty("commodityKey"))
            object.commodityKey = message.commodityKey;
        if (message.modifications && message.modifications.length) {
            object.modifications = [];
            for (var j = 0; j < message.modifications.length; ++j)
                object.modifications[j] = $root.CommodityCategoryModifyInfo.toObject(message.modifications[j], options);
        }
        return object;
    };

    /**
     * Converts this CommodityCategoryModifyRequest to JSON.
     * @function toJSON
     * @memberof CommodityCategoryModifyRequest
     * @instance
     * @returns {Object.<string,*>} JSON object
     */
    CommodityCategoryModifyRequest.prototype.toJSON = function toJSON() {
        return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
    };

    /**
     * Gets the default type url for CommodityCategoryModifyRequest
     * @function getTypeUrl
     * @memberof CommodityCategoryModifyRequest
     * @static
     * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
     * @returns {string} The default type url
     */
    CommodityCategoryModifyRequest.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
        if (typeUrlPrefix === undefined) {
            typeUrlPrefix = "type.googleapis.com";
        }
        return typeUrlPrefix + "/CommodityCategoryModifyRequest";
    };

    return CommodityCategoryModifyRequest;
})();

$root.CommodityCategoryResponse = (function() {

    /**
     * Properties of a CommodityCategoryResponse.
     * @exports ICommodityCategoryResponse
     * @interface ICommodityCategoryResponse
     * @property {Array.<string>|null} [categoryKeys] CommodityCategoryResponse categoryKeys
     */

    /**
     * Constructs a new CommodityCategoryResponse.
     * @exports CommodityCategoryResponse
     * @classdesc Represents a CommodityCategoryResponse.
     * @implements ICommodityCategoryResponse
     * @constructor
     * @param {ICommodityCategoryResponse=} [properties] Properties to set
     */
    function CommodityCategoryResponse(properties) {
        this.categoryKeys = [];
        if (properties)
            for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                if (properties[keys[i]] != null)
                    this[keys[i]] = properties[keys[i]];
    }

    /**
     * CommodityCategoryResponse categoryKeys.
     * @member {Array.<string>} categoryKeys
     * @memberof CommodityCategoryResponse
     * @instance
     */
    CommodityCategoryResponse.prototype.categoryKeys = $util.emptyArray;

    /**
     * Creates a new CommodityCategoryResponse instance using the specified properties.
     * @function create
     * @memberof CommodityCategoryResponse
     * @static
     * @param {ICommodityCategoryResponse=} [properties] Properties to set
     * @returns {CommodityCategoryResponse} CommodityCategoryResponse instance
     */
    CommodityCategoryResponse.create = function create(properties) {
        return new CommodityCategoryResponse(properties);
    };

    /**
     * Encodes the specified CommodityCategoryResponse message. Does not implicitly {@link CommodityCategoryResponse.verify|verify} messages.
     * @function encode
     * @memberof CommodityCategoryResponse
     * @static
     * @param {ICommodityCategoryResponse} message CommodityCategoryResponse message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    CommodityCategoryResponse.encode = function encode(message, writer) {
        if (!writer)
            writer = $Writer.create();
        if (message.categoryKeys != null && message.categoryKeys.length)
            for (var i = 0; i < message.categoryKeys.length; ++i)
                writer.uint32(/* id 1, wireType 2 =*/10).string(message.categoryKeys[i]);
        return writer;
    };

    /**
     * Encodes the specified CommodityCategoryResponse message, length delimited. Does not implicitly {@link CommodityCategoryResponse.verify|verify} messages.
     * @function encodeDelimited
     * @memberof CommodityCategoryResponse
     * @static
     * @param {ICommodityCategoryResponse} message CommodityCategoryResponse message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    CommodityCategoryResponse.encodeDelimited = function encodeDelimited(message, writer) {
        return this.encode(message, writer).ldelim();
    };

    /**
     * Decodes a CommodityCategoryResponse message from the specified reader or buffer.
     * @function decode
     * @memberof CommodityCategoryResponse
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @param {number} [length] Message length if known beforehand
     * @returns {CommodityCategoryResponse} CommodityCategoryResponse
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    CommodityCategoryResponse.decode = function decode(reader, length, error) {
        if (!(reader instanceof $Reader))
            reader = $Reader.create(reader);
        var end = length === undefined ? reader.len : reader.pos + length, message = new $root.CommodityCategoryResponse();
        while (reader.pos < end) {
            var tag = reader.uint32();
            if (tag === error)
                break;
            switch (tag >>> 3) {
            case 1: {
                    if (!(message.categoryKeys && message.categoryKeys.length))
                        message.categoryKeys = [];
                    message.categoryKeys.push(reader.string());
                    break;
                }
            default:
                reader.skipType(tag & 7);
                break;
            }
        }
        return message;
    };

    /**
     * Decodes a CommodityCategoryResponse message from the specified reader or buffer, length delimited.
     * @function decodeDelimited
     * @memberof CommodityCategoryResponse
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @returns {CommodityCategoryResponse} CommodityCategoryResponse
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    CommodityCategoryResponse.decodeDelimited = function decodeDelimited(reader) {
        if (!(reader instanceof $Reader))
            reader = new $Reader(reader);
        return this.decode(reader, reader.uint32());
    };

    /**
     * Verifies a CommodityCategoryResponse message.
     * @function verify
     * @memberof CommodityCategoryResponse
     * @static
     * @param {Object.<string,*>} message Plain object to verify
     * @returns {string|null} `null` if valid, otherwise the reason why it is not
     */
    CommodityCategoryResponse.verify = function verify(message) {
        if (typeof message !== "object" || message === null)
            return "object expected";
        if (message.categoryKeys != null && message.hasOwnProperty("categoryKeys")) {
            if (!Array.isArray(message.categoryKeys))
                return "categoryKeys: array expected";
            for (var i = 0; i < message.categoryKeys.length; ++i)
                if (!$util.isString(message.categoryKeys[i]))
                    return "categoryKeys: string[] expected";
        }
        return null;
    };

    /**
     * Creates a CommodityCategoryResponse message from a plain object. Also converts values to their respective internal types.
     * @function fromObject
     * @memberof CommodityCategoryResponse
     * @static
     * @param {Object.<string,*>} object Plain object
     * @returns {CommodityCategoryResponse} CommodityCategoryResponse
     */
    CommodityCategoryResponse.fromObject = function fromObject(object) {
        if (object instanceof $root.CommodityCategoryResponse)
            return object;
        var message = new $root.CommodityCategoryResponse();
        if (object.categoryKeys) {
            if (!Array.isArray(object.categoryKeys))
                throw TypeError(".CommodityCategoryResponse.categoryKeys: array expected");
            message.categoryKeys = [];
            for (var i = 0; i < object.categoryKeys.length; ++i)
                message.categoryKeys[i] = String(object.categoryKeys[i]);
        }
        return message;
    };

    /**
     * Creates a plain object from a CommodityCategoryResponse message. Also converts values to other types if specified.
     * @function toObject
     * @memberof CommodityCategoryResponse
     * @static
     * @param {CommodityCategoryResponse} message CommodityCategoryResponse
     * @param {$protobuf.IConversionOptions} [options] Conversion options
     * @returns {Object.<string,*>} Plain object
     */
    CommodityCategoryResponse.toObject = function toObject(message, options) {
        if (!options)
            options = {};
        var object = {};
        if (options.arrays || options.defaults)
            object.categoryKeys = [];
        if (message.categoryKeys && message.categoryKeys.length) {
            object.categoryKeys = [];
            for (var j = 0; j < message.categoryKeys.length; ++j)
                object.categoryKeys[j] = message.categoryKeys[j];
        }
        return object;
    };

    /**
     * Converts this CommodityCategoryResponse to JSON.
     * @function toJSON
     * @memberof CommodityCategoryResponse
     * @instance
     * @returns {Object.<string,*>} JSON object
     */
    CommodityCategoryResponse.prototype.toJSON = function toJSON() {
        return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
    };

    /**
     * Gets the default type url for CommodityCategoryResponse
     * @function getTypeUrl
     * @memberof CommodityCategoryResponse
     * @static
     * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
     * @returns {string} The default type url
     */
    CommodityCategoryResponse.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
        if (typeUrlPrefix === undefined) {
            typeUrlPrefix = "type.googleapis.com";
        }
        return typeUrlPrefix + "/CommodityCategoryResponse";
    };

    return CommodityCategoryResponse;
})();

$root.CommodityPromotionModifyRequest = (function() {

    /**
     * Properties of a CommodityPromotionModifyRequest.
     * @exports ICommodityPromotionModifyRequest
     * @interface ICommodityPromotionModifyRequest
     * @property {string|null} [credential] CommodityPromotionModifyRequest credential
     * @property {string|null} [specKey] CommodityPromotionModifyRequest specKey
     * @property {string|null} [promotionKey] CommodityPromotionModifyRequest promotionKey
     * @property {IDecimal|null} [discount] CommodityPromotionModifyRequest discount
     * @property {ModifyOperation|null} [operation] CommodityPromotionModifyRequest operation
     */

    /**
     * Constructs a new CommodityPromotionModifyRequest.
     * @exports CommodityPromotionModifyRequest
     * @classdesc Represents a CommodityPromotionModifyRequest.
     * @implements ICommodityPromotionModifyRequest
     * @constructor
     * @param {ICommodityPromotionModifyRequest=} [properties] Properties to set
     */
    function CommodityPromotionModifyRequest(properties) {
        if (properties)
            for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                if (properties[keys[i]] != null)
                    this[keys[i]] = properties[keys[i]];
    }

    /**
     * CommodityPromotionModifyRequest credential.
     * @member {string} credential
     * @memberof CommodityPromotionModifyRequest
     * @instance
     */
    CommodityPromotionModifyRequest.prototype.credential = "";

    /**
     * CommodityPromotionModifyRequest specKey.
     * @member {string} specKey
     * @memberof CommodityPromotionModifyRequest
     * @instance
     */
    CommodityPromotionModifyRequest.prototype.specKey = "";

    /**
     * CommodityPromotionModifyRequest promotionKey.
     * @member {string} promotionKey
     * @memberof CommodityPromotionModifyRequest
     * @instance
     */
    CommodityPromotionModifyRequest.prototype.promotionKey = "";

    /**
     * CommodityPromotionModifyRequest discount.
     * @member {IDecimal|null|undefined} discount
     * @memberof CommodityPromotionModifyRequest
     * @instance
     */
    CommodityPromotionModifyRequest.prototype.discount = null;

    /**
     * CommodityPromotionModifyRequest operation.
     * @member {ModifyOperation} operation
     * @memberof CommodityPromotionModifyRequest
     * @instance
     */
    CommodityPromotionModifyRequest.prototype.operation = 0;

    /**
     * Creates a new CommodityPromotionModifyRequest instance using the specified properties.
     * @function create
     * @memberof CommodityPromotionModifyRequest
     * @static
     * @param {ICommodityPromotionModifyRequest=} [properties] Properties to set
     * @returns {CommodityPromotionModifyRequest} CommodityPromotionModifyRequest instance
     */
    CommodityPromotionModifyRequest.create = function create(properties) {
        return new CommodityPromotionModifyRequest(properties);
    };

    /**
     * Encodes the specified CommodityPromotionModifyRequest message. Does not implicitly {@link CommodityPromotionModifyRequest.verify|verify} messages.
     * @function encode
     * @memberof CommodityPromotionModifyRequest
     * @static
     * @param {ICommodityPromotionModifyRequest} message CommodityPromotionModifyRequest message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    CommodityPromotionModifyRequest.encode = function encode(message, writer) {
        if (!writer)
            writer = $Writer.create();
        if (message.credential != null && Object.hasOwnProperty.call(message, "credential"))
            writer.uint32(/* id 1, wireType 2 =*/10).string(message.credential);
        if (message.specKey != null && Object.hasOwnProperty.call(message, "specKey"))
            writer.uint32(/* id 2, wireType 2 =*/18).string(message.specKey);
        if (message.promotionKey != null && Object.hasOwnProperty.call(message, "promotionKey"))
            writer.uint32(/* id 3, wireType 2 =*/26).string(message.promotionKey);
        if (message.discount != null && Object.hasOwnProperty.call(message, "discount"))
            $root.Decimal.encode(message.discount, writer.uint32(/* id 4, wireType 2 =*/34).fork()).ldelim();
        if (message.operation != null && Object.hasOwnProperty.call(message, "operation"))
            writer.uint32(/* id 5, wireType 0 =*/40).int32(message.operation);
        return writer;
    };

    /**
     * Encodes the specified CommodityPromotionModifyRequest message, length delimited. Does not implicitly {@link CommodityPromotionModifyRequest.verify|verify} messages.
     * @function encodeDelimited
     * @memberof CommodityPromotionModifyRequest
     * @static
     * @param {ICommodityPromotionModifyRequest} message CommodityPromotionModifyRequest message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    CommodityPromotionModifyRequest.encodeDelimited = function encodeDelimited(message, writer) {
        return this.encode(message, writer).ldelim();
    };

    /**
     * Decodes a CommodityPromotionModifyRequest message from the specified reader or buffer.
     * @function decode
     * @memberof CommodityPromotionModifyRequest
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @param {number} [length] Message length if known beforehand
     * @returns {CommodityPromotionModifyRequest} CommodityPromotionModifyRequest
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    CommodityPromotionModifyRequest.decode = function decode(reader, length, error) {
        if (!(reader instanceof $Reader))
            reader = $Reader.create(reader);
        var end = length === undefined ? reader.len : reader.pos + length, message = new $root.CommodityPromotionModifyRequest();
        while (reader.pos < end) {
            var tag = reader.uint32();
            if (tag === error)
                break;
            switch (tag >>> 3) {
            case 1: {
                    message.credential = reader.string();
                    break;
                }
            case 2: {
                    message.specKey = reader.string();
                    break;
                }
            case 3: {
                    message.promotionKey = reader.string();
                    break;
                }
            case 4: {
                    message.discount = $root.Decimal.decode(reader, reader.uint32());
                    break;
                }
            case 5: {
                    message.operation = reader.int32();
                    break;
                }
            default:
                reader.skipType(tag & 7);
                break;
            }
        }
        return message;
    };

    /**
     * Decodes a CommodityPromotionModifyRequest message from the specified reader or buffer, length delimited.
     * @function decodeDelimited
     * @memberof CommodityPromotionModifyRequest
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @returns {CommodityPromotionModifyRequest} CommodityPromotionModifyRequest
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    CommodityPromotionModifyRequest.decodeDelimited = function decodeDelimited(reader) {
        if (!(reader instanceof $Reader))
            reader = new $Reader(reader);
        return this.decode(reader, reader.uint32());
    };

    /**
     * Verifies a CommodityPromotionModifyRequest message.
     * @function verify
     * @memberof CommodityPromotionModifyRequest
     * @static
     * @param {Object.<string,*>} message Plain object to verify
     * @returns {string|null} `null` if valid, otherwise the reason why it is not
     */
    CommodityPromotionModifyRequest.verify = function verify(message) {
        if (typeof message !== "object" || message === null)
            return "object expected";
        if (message.credential != null && message.hasOwnProperty("credential"))
            if (!$util.isString(message.credential))
                return "credential: string expected";
        if (message.specKey != null && message.hasOwnProperty("specKey"))
            if (!$util.isString(message.specKey))
                return "specKey: string expected";
        if (message.promotionKey != null && message.hasOwnProperty("promotionKey"))
            if (!$util.isString(message.promotionKey))
                return "promotionKey: string expected";
        if (message.discount != null && message.hasOwnProperty("discount")) {
            var error = $root.Decimal.verify(message.discount);
            if (error)
                return "discount." + error;
        }
        if (message.operation != null && message.hasOwnProperty("operation"))
            switch (message.operation) {
            default:
                return "operation: enum value expected";
            case 0:
            case 1:
            case 2:
                break;
            }
        return null;
    };

    /**
     * Creates a CommodityPromotionModifyRequest message from a plain object. Also converts values to their respective internal types.
     * @function fromObject
     * @memberof CommodityPromotionModifyRequest
     * @static
     * @param {Object.<string,*>} object Plain object
     * @returns {CommodityPromotionModifyRequest} CommodityPromotionModifyRequest
     */
    CommodityPromotionModifyRequest.fromObject = function fromObject(object) {
        if (object instanceof $root.CommodityPromotionModifyRequest)
            return object;
        var message = new $root.CommodityPromotionModifyRequest();
        if (object.credential != null)
            message.credential = String(object.credential);
        if (object.specKey != null)
            message.specKey = String(object.specKey);
        if (object.promotionKey != null)
            message.promotionKey = String(object.promotionKey);
        if (object.discount != null) {
            if (typeof object.discount !== "object")
                throw TypeError(".CommodityPromotionModifyRequest.discount: object expected");
            message.discount = $root.Decimal.fromObject(object.discount);
        }
        switch (object.operation) {
        default:
            if (typeof object.operation === "number") {
                message.operation = object.operation;
                break;
            }
            break;
        case "OP_ADD":
        case 0:
            message.operation = 0;
            break;
        case "OP_REMOVE":
        case 1:
            message.operation = 1;
            break;
        case "OP_MODIFY":
        case 2:
            message.operation = 2;
            break;
        }
        return message;
    };

    /**
     * Creates a plain object from a CommodityPromotionModifyRequest message. Also converts values to other types if specified.
     * @function toObject
     * @memberof CommodityPromotionModifyRequest
     * @static
     * @param {CommodityPromotionModifyRequest} message CommodityPromotionModifyRequest
     * @param {$protobuf.IConversionOptions} [options] Conversion options
     * @returns {Object.<string,*>} Plain object
     */
    CommodityPromotionModifyRequest.toObject = function toObject(message, options) {
        if (!options)
            options = {};
        var object = {};
        if (options.defaults) {
            object.credential = "";
            object.specKey = "";
            object.promotionKey = "";
            object.discount = null;
            object.operation = options.enums === String ? "OP_ADD" : 0;
        }
        if (message.credential != null && message.hasOwnProperty("credential"))
            object.credential = message.credential;
        if (message.specKey != null && message.hasOwnProperty("specKey"))
            object.specKey = message.specKey;
        if (message.promotionKey != null && message.hasOwnProperty("promotionKey"))
            object.promotionKey = message.promotionKey;
        if (message.discount != null && message.hasOwnProperty("discount"))
            object.discount = $root.Decimal.toObject(message.discount, options);
        if (message.operation != null && message.hasOwnProperty("operation"))
            object.operation = options.enums === String ? $root.ModifyOperation[message.operation] === undefined ? message.operation : $root.ModifyOperation[message.operation] : message.operation;
        return object;
    };

    /**
     * Converts this CommodityPromotionModifyRequest to JSON.
     * @function toJSON
     * @memberof CommodityPromotionModifyRequest
     * @instance
     * @returns {Object.<string,*>} JSON object
     */
    CommodityPromotionModifyRequest.prototype.toJSON = function toJSON() {
        return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
    };

    /**
     * Gets the default type url for CommodityPromotionModifyRequest
     * @function getTypeUrl
     * @memberof CommodityPromotionModifyRequest
     * @static
     * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
     * @returns {string} The default type url
     */
    CommodityPromotionModifyRequest.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
        if (typeUrlPrefix === undefined) {
            typeUrlPrefix = "type.googleapis.com";
        }
        return typeUrlPrefix + "/CommodityPromotionModifyRequest";
    };

    return CommodityPromotionModifyRequest;
})();

$root.CommoditySpecCreateResponse = (function() {

    /**
     * Properties of a CommoditySpecCreateResponse.
     * @exports ICommoditySpecCreateResponse
     * @interface ICommoditySpecCreateResponse
     * @property {Array.<string>|null} [specKeys] CommoditySpecCreateResponse specKeys
     */

    /**
     * Constructs a new CommoditySpecCreateResponse.
     * @exports CommoditySpecCreateResponse
     * @classdesc Represents a CommoditySpecCreateResponse.
     * @implements ICommoditySpecCreateResponse
     * @constructor
     * @param {ICommoditySpecCreateResponse=} [properties] Properties to set
     */
    function CommoditySpecCreateResponse(properties) {
        this.specKeys = [];
        if (properties)
            for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                if (properties[keys[i]] != null)
                    this[keys[i]] = properties[keys[i]];
    }

    /**
     * CommoditySpecCreateResponse specKeys.
     * @member {Array.<string>} specKeys
     * @memberof CommoditySpecCreateResponse
     * @instance
     */
    CommoditySpecCreateResponse.prototype.specKeys = $util.emptyArray;

    /**
     * Creates a new CommoditySpecCreateResponse instance using the specified properties.
     * @function create
     * @memberof CommoditySpecCreateResponse
     * @static
     * @param {ICommoditySpecCreateResponse=} [properties] Properties to set
     * @returns {CommoditySpecCreateResponse} CommoditySpecCreateResponse instance
     */
    CommoditySpecCreateResponse.create = function create(properties) {
        return new CommoditySpecCreateResponse(properties);
    };

    /**
     * Encodes the specified CommoditySpecCreateResponse message. Does not implicitly {@link CommoditySpecCreateResponse.verify|verify} messages.
     * @function encode
     * @memberof CommoditySpecCreateResponse
     * @static
     * @param {ICommoditySpecCreateResponse} message CommoditySpecCreateResponse message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    CommoditySpecCreateResponse.encode = function encode(message, writer) {
        if (!writer)
            writer = $Writer.create();
        if (message.specKeys != null && message.specKeys.length)
            for (var i = 0; i < message.specKeys.length; ++i)
                writer.uint32(/* id 1, wireType 2 =*/10).string(message.specKeys[i]);
        return writer;
    };

    /**
     * Encodes the specified CommoditySpecCreateResponse message, length delimited. Does not implicitly {@link CommoditySpecCreateResponse.verify|verify} messages.
     * @function encodeDelimited
     * @memberof CommoditySpecCreateResponse
     * @static
     * @param {ICommoditySpecCreateResponse} message CommoditySpecCreateResponse message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    CommoditySpecCreateResponse.encodeDelimited = function encodeDelimited(message, writer) {
        return this.encode(message, writer).ldelim();
    };

    /**
     * Decodes a CommoditySpecCreateResponse message from the specified reader or buffer.
     * @function decode
     * @memberof CommoditySpecCreateResponse
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @param {number} [length] Message length if known beforehand
     * @returns {CommoditySpecCreateResponse} CommoditySpecCreateResponse
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    CommoditySpecCreateResponse.decode = function decode(reader, length, error) {
        if (!(reader instanceof $Reader))
            reader = $Reader.create(reader);
        var end = length === undefined ? reader.len : reader.pos + length, message = new $root.CommoditySpecCreateResponse();
        while (reader.pos < end) {
            var tag = reader.uint32();
            if (tag === error)
                break;
            switch (tag >>> 3) {
            case 1: {
                    if (!(message.specKeys && message.specKeys.length))
                        message.specKeys = [];
                    message.specKeys.push(reader.string());
                    break;
                }
            default:
                reader.skipType(tag & 7);
                break;
            }
        }
        return message;
    };

    /**
     * Decodes a CommoditySpecCreateResponse message from the specified reader or buffer, length delimited.
     * @function decodeDelimited
     * @memberof CommoditySpecCreateResponse
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @returns {CommoditySpecCreateResponse} CommoditySpecCreateResponse
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    CommoditySpecCreateResponse.decodeDelimited = function decodeDelimited(reader) {
        if (!(reader instanceof $Reader))
            reader = new $Reader(reader);
        return this.decode(reader, reader.uint32());
    };

    /**
     * Verifies a CommoditySpecCreateResponse message.
     * @function verify
     * @memberof CommoditySpecCreateResponse
     * @static
     * @param {Object.<string,*>} message Plain object to verify
     * @returns {string|null} `null` if valid, otherwise the reason why it is not
     */
    CommoditySpecCreateResponse.verify = function verify(message) {
        if (typeof message !== "object" || message === null)
            return "object expected";
        if (message.specKeys != null && message.hasOwnProperty("specKeys")) {
            if (!Array.isArray(message.specKeys))
                return "specKeys: array expected";
            for (var i = 0; i < message.specKeys.length; ++i)
                if (!$util.isString(message.specKeys[i]))
                    return "specKeys: string[] expected";
        }
        return null;
    };

    /**
     * Creates a CommoditySpecCreateResponse message from a plain object. Also converts values to their respective internal types.
     * @function fromObject
     * @memberof CommoditySpecCreateResponse
     * @static
     * @param {Object.<string,*>} object Plain object
     * @returns {CommoditySpecCreateResponse} CommoditySpecCreateResponse
     */
    CommoditySpecCreateResponse.fromObject = function fromObject(object) {
        if (object instanceof $root.CommoditySpecCreateResponse)
            return object;
        var message = new $root.CommoditySpecCreateResponse();
        if (object.specKeys) {
            if (!Array.isArray(object.specKeys))
                throw TypeError(".CommoditySpecCreateResponse.specKeys: array expected");
            message.specKeys = [];
            for (var i = 0; i < object.specKeys.length; ++i)
                message.specKeys[i] = String(object.specKeys[i]);
        }
        return message;
    };

    /**
     * Creates a plain object from a CommoditySpecCreateResponse message. Also converts values to other types if specified.
     * @function toObject
     * @memberof CommoditySpecCreateResponse
     * @static
     * @param {CommoditySpecCreateResponse} message CommoditySpecCreateResponse
     * @param {$protobuf.IConversionOptions} [options] Conversion options
     * @returns {Object.<string,*>} Plain object
     */
    CommoditySpecCreateResponse.toObject = function toObject(message, options) {
        if (!options)
            options = {};
        var object = {};
        if (options.arrays || options.defaults)
            object.specKeys = [];
        if (message.specKeys && message.specKeys.length) {
            object.specKeys = [];
            for (var j = 0; j < message.specKeys.length; ++j)
                object.specKeys[j] = message.specKeys[j];
        }
        return object;
    };

    /**
     * Converts this CommoditySpecCreateResponse to JSON.
     * @function toJSON
     * @memberof CommoditySpecCreateResponse
     * @instance
     * @returns {Object.<string,*>} JSON object
     */
    CommoditySpecCreateResponse.prototype.toJSON = function toJSON() {
        return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
    };

    /**
     * Gets the default type url for CommoditySpecCreateResponse
     * @function getTypeUrl
     * @memberof CommoditySpecCreateResponse
     * @static
     * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
     * @returns {string} The default type url
     */
    CommoditySpecCreateResponse.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
        if (typeUrlPrefix === undefined) {
            typeUrlPrefix = "type.googleapis.com";
        }
        return typeUrlPrefix + "/CommoditySpecCreateResponse";
    };

    return CommoditySpecCreateResponse;
})();

$root.CommodityBriefInfo = (function() {

    /**
     * Properties of a CommodityBriefInfo.
     * @exports ICommodityBriefInfo
     * @interface ICommodityBriefInfo
     * @property {string|null} [commodityName] CommodityBriefInfo commodityName
     * @property {string|null} [majorSpecName] CommodityBriefInfo majorSpecName
     * @property {IDecimal|null} [basePrice] CommodityBriefInfo basePrice
     * @property {string|null} [briefURI] CommodityBriefInfo briefURI
     * @property {string|null} [detailKey] CommodityBriefInfo detailKey
     * @property {boolean|null} [inStock] CommodityBriefInfo inStock
     * @property {boolean|null} [hasPromotion] CommodityBriefInfo hasPromotion
     * @property {IDecimal|null} [discount] CommodityBriefInfo discount
     */

    /**
     * Constructs a new CommodityBriefInfo.
     * @exports CommodityBriefInfo
     * @classdesc basic structures
     * @implements ICommodityBriefInfo
     * @constructor
     * @param {ICommodityBriefInfo=} [properties] Properties to set
     */
    function CommodityBriefInfo(properties) {
        if (properties)
            for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                if (properties[keys[i]] != null)
                    this[keys[i]] = properties[keys[i]];
    }

    /**
     * CommodityBriefInfo commodityName.
     * @member {string} commodityName
     * @memberof CommodityBriefInfo
     * @instance
     */
    CommodityBriefInfo.prototype.commodityName = "";

    /**
     * CommodityBriefInfo majorSpecName.
     * @member {string} majorSpecName
     * @memberof CommodityBriefInfo
     * @instance
     */
    CommodityBriefInfo.prototype.majorSpecName = "";

    /**
     * CommodityBriefInfo basePrice.
     * @member {IDecimal|null|undefined} basePrice
     * @memberof CommodityBriefInfo
     * @instance
     */
    CommodityBriefInfo.prototype.basePrice = null;

    /**
     * CommodityBriefInfo briefURI.
     * @member {string} briefURI
     * @memberof CommodityBriefInfo
     * @instance
     */
    CommodityBriefInfo.prototype.briefURI = "";

    /**
     * CommodityBriefInfo detailKey.
     * @member {string} detailKey
     * @memberof CommodityBriefInfo
     * @instance
     */
    CommodityBriefInfo.prototype.detailKey = "";

    /**
     * CommodityBriefInfo inStock.
     * @member {boolean} inStock
     * @memberof CommodityBriefInfo
     * @instance
     */
    CommodityBriefInfo.prototype.inStock = false;

    /**
     * CommodityBriefInfo hasPromotion.
     * @member {boolean} hasPromotion
     * @memberof CommodityBriefInfo
     * @instance
     */
    CommodityBriefInfo.prototype.hasPromotion = false;

    /**
     * CommodityBriefInfo discount.
     * @member {IDecimal|null|undefined} discount
     * @memberof CommodityBriefInfo
     * @instance
     */
    CommodityBriefInfo.prototype.discount = null;

    /**
     * Creates a new CommodityBriefInfo instance using the specified properties.
     * @function create
     * @memberof CommodityBriefInfo
     * @static
     * @param {ICommodityBriefInfo=} [properties] Properties to set
     * @returns {CommodityBriefInfo} CommodityBriefInfo instance
     */
    CommodityBriefInfo.create = function create(properties) {
        return new CommodityBriefInfo(properties);
    };

    /**
     * Encodes the specified CommodityBriefInfo message. Does not implicitly {@link CommodityBriefInfo.verify|verify} messages.
     * @function encode
     * @memberof CommodityBriefInfo
     * @static
     * @param {ICommodityBriefInfo} message CommodityBriefInfo message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    CommodityBriefInfo.encode = function encode(message, writer) {
        if (!writer)
            writer = $Writer.create();
        if (message.commodityName != null && Object.hasOwnProperty.call(message, "commodityName"))
            writer.uint32(/* id 1, wireType 2 =*/10).string(message.commodityName);
        if (message.majorSpecName != null && Object.hasOwnProperty.call(message, "majorSpecName"))
            writer.uint32(/* id 2, wireType 2 =*/18).string(message.majorSpecName);
        if (message.basePrice != null && Object.hasOwnProperty.call(message, "basePrice"))
            $root.Decimal.encode(message.basePrice, writer.uint32(/* id 3, wireType 2 =*/26).fork()).ldelim();
        if (message.briefURI != null && Object.hasOwnProperty.call(message, "briefURI"))
            writer.uint32(/* id 4, wireType 2 =*/34).string(message.briefURI);
        if (message.detailKey != null && Object.hasOwnProperty.call(message, "detailKey"))
            writer.uint32(/* id 5, wireType 2 =*/42).string(message.detailKey);
        if (message.inStock != null && Object.hasOwnProperty.call(message, "inStock"))
            writer.uint32(/* id 6, wireType 0 =*/48).bool(message.inStock);
        if (message.hasPromotion != null && Object.hasOwnProperty.call(message, "hasPromotion"))
            writer.uint32(/* id 7, wireType 0 =*/56).bool(message.hasPromotion);
        if (message.discount != null && Object.hasOwnProperty.call(message, "discount"))
            $root.Decimal.encode(message.discount, writer.uint32(/* id 8, wireType 2 =*/66).fork()).ldelim();
        return writer;
    };

    /**
     * Encodes the specified CommodityBriefInfo message, length delimited. Does not implicitly {@link CommodityBriefInfo.verify|verify} messages.
     * @function encodeDelimited
     * @memberof CommodityBriefInfo
     * @static
     * @param {ICommodityBriefInfo} message CommodityBriefInfo message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    CommodityBriefInfo.encodeDelimited = function encodeDelimited(message, writer) {
        return this.encode(message, writer).ldelim();
    };

    /**
     * Decodes a CommodityBriefInfo message from the specified reader or buffer.
     * @function decode
     * @memberof CommodityBriefInfo
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @param {number} [length] Message length if known beforehand
     * @returns {CommodityBriefInfo} CommodityBriefInfo
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    CommodityBriefInfo.decode = function decode(reader, length, error) {
        if (!(reader instanceof $Reader))
            reader = $Reader.create(reader);
        var end = length === undefined ? reader.len : reader.pos + length, message = new $root.CommodityBriefInfo();
        while (reader.pos < end) {
            var tag = reader.uint32();
            if (tag === error)
                break;
            switch (tag >>> 3) {
            case 1: {
                    message.commodityName = reader.string();
                    break;
                }
            case 2: {
                    message.majorSpecName = reader.string();
                    break;
                }
            case 3: {
                    message.basePrice = $root.Decimal.decode(reader, reader.uint32());
                    break;
                }
            case 4: {
                    message.briefURI = reader.string();
                    break;
                }
            case 5: {
                    message.detailKey = reader.string();
                    break;
                }
            case 6: {
                    message.inStock = reader.bool();
                    break;
                }
            case 7: {
                    message.hasPromotion = reader.bool();
                    break;
                }
            case 8: {
                    message.discount = $root.Decimal.decode(reader, reader.uint32());
                    break;
                }
            default:
                reader.skipType(tag & 7);
                break;
            }
        }
        return message;
    };

    /**
     * Decodes a CommodityBriefInfo message from the specified reader or buffer, length delimited.
     * @function decodeDelimited
     * @memberof CommodityBriefInfo
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @returns {CommodityBriefInfo} CommodityBriefInfo
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    CommodityBriefInfo.decodeDelimited = function decodeDelimited(reader) {
        if (!(reader instanceof $Reader))
            reader = new $Reader(reader);
        return this.decode(reader, reader.uint32());
    };

    /**
     * Verifies a CommodityBriefInfo message.
     * @function verify
     * @memberof CommodityBriefInfo
     * @static
     * @param {Object.<string,*>} message Plain object to verify
     * @returns {string|null} `null` if valid, otherwise the reason why it is not
     */
    CommodityBriefInfo.verify = function verify(message) {
        if (typeof message !== "object" || message === null)
            return "object expected";
        if (message.commodityName != null && message.hasOwnProperty("commodityName"))
            if (!$util.isString(message.commodityName))
                return "commodityName: string expected";
        if (message.majorSpecName != null && message.hasOwnProperty("majorSpecName"))
            if (!$util.isString(message.majorSpecName))
                return "majorSpecName: string expected";
        if (message.basePrice != null && message.hasOwnProperty("basePrice")) {
            var error = $root.Decimal.verify(message.basePrice);
            if (error)
                return "basePrice." + error;
        }
        if (message.briefURI != null && message.hasOwnProperty("briefURI"))
            if (!$util.isString(message.briefURI))
                return "briefURI: string expected";
        if (message.detailKey != null && message.hasOwnProperty("detailKey"))
            if (!$util.isString(message.detailKey))
                return "detailKey: string expected";
        if (message.inStock != null && message.hasOwnProperty("inStock"))
            if (typeof message.inStock !== "boolean")
                return "inStock: boolean expected";
        if (message.hasPromotion != null && message.hasOwnProperty("hasPromotion"))
            if (typeof message.hasPromotion !== "boolean")
                return "hasPromotion: boolean expected";
        if (message.discount != null && message.hasOwnProperty("discount")) {
            var error = $root.Decimal.verify(message.discount);
            if (error)
                return "discount." + error;
        }
        return null;
    };

    /**
     * Creates a CommodityBriefInfo message from a plain object. Also converts values to their respective internal types.
     * @function fromObject
     * @memberof CommodityBriefInfo
     * @static
     * @param {Object.<string,*>} object Plain object
     * @returns {CommodityBriefInfo} CommodityBriefInfo
     */
    CommodityBriefInfo.fromObject = function fromObject(object) {
        if (object instanceof $root.CommodityBriefInfo)
            return object;
        var message = new $root.CommodityBriefInfo();
        if (object.commodityName != null)
            message.commodityName = String(object.commodityName);
        if (object.majorSpecName != null)
            message.majorSpecName = String(object.majorSpecName);
        if (object.basePrice != null) {
            if (typeof object.basePrice !== "object")
                throw TypeError(".CommodityBriefInfo.basePrice: object expected");
            message.basePrice = $root.Decimal.fromObject(object.basePrice);
        }
        if (object.briefURI != null)
            message.briefURI = String(object.briefURI);
        if (object.detailKey != null)
            message.detailKey = String(object.detailKey);
        if (object.inStock != null)
            message.inStock = Boolean(object.inStock);
        if (object.hasPromotion != null)
            message.hasPromotion = Boolean(object.hasPromotion);
        if (object.discount != null) {
            if (typeof object.discount !== "object")
                throw TypeError(".CommodityBriefInfo.discount: object expected");
            message.discount = $root.Decimal.fromObject(object.discount);
        }
        return message;
    };

    /**
     * Creates a plain object from a CommodityBriefInfo message. Also converts values to other types if specified.
     * @function toObject
     * @memberof CommodityBriefInfo
     * @static
     * @param {CommodityBriefInfo} message CommodityBriefInfo
     * @param {$protobuf.IConversionOptions} [options] Conversion options
     * @returns {Object.<string,*>} Plain object
     */
    CommodityBriefInfo.toObject = function toObject(message, options) {
        if (!options)
            options = {};
        var object = {};
        if (options.defaults) {
            object.commodityName = "";
            object.majorSpecName = "";
            object.basePrice = null;
            object.briefURI = "";
            object.detailKey = "";
            object.inStock = false;
            object.hasPromotion = false;
            object.discount = null;
        }
        if (message.commodityName != null && message.hasOwnProperty("commodityName"))
            object.commodityName = message.commodityName;
        if (message.majorSpecName != null && message.hasOwnProperty("majorSpecName"))
            object.majorSpecName = message.majorSpecName;
        if (message.basePrice != null && message.hasOwnProperty("basePrice"))
            object.basePrice = $root.Decimal.toObject(message.basePrice, options);
        if (message.briefURI != null && message.hasOwnProperty("briefURI"))
            object.briefURI = message.briefURI;
        if (message.detailKey != null && message.hasOwnProperty("detailKey"))
            object.detailKey = message.detailKey;
        if (message.inStock != null && message.hasOwnProperty("inStock"))
            object.inStock = message.inStock;
        if (message.hasPromotion != null && message.hasOwnProperty("hasPromotion"))
            object.hasPromotion = message.hasPromotion;
        if (message.discount != null && message.hasOwnProperty("discount"))
            object.discount = $root.Decimal.toObject(message.discount, options);
        return object;
    };

    /**
     * Converts this CommodityBriefInfo to JSON.
     * @function toJSON
     * @memberof CommodityBriefInfo
     * @instance
     * @returns {Object.<string,*>} JSON object
     */
    CommodityBriefInfo.prototype.toJSON = function toJSON() {
        return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
    };

    /**
     * Gets the default type url for CommodityBriefInfo
     * @function getTypeUrl
     * @memberof CommodityBriefInfo
     * @static
     * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
     * @returns {string} The default type url
     */
    CommodityBriefInfo.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
        if (typeUrlPrefix === undefined) {
            typeUrlPrefix = "type.googleapis.com";
        }
        return typeUrlPrefix + "/CommodityBriefInfo";
    };

    return CommodityBriefInfo;
})();

$root.CommoditySpecification = (function() {

    /**
     * Properties of a CommoditySpecification.
     * @exports ICommoditySpecification
     * @interface ICommoditySpecification
     * @property {string|null} [specName] CommoditySpecification specName
     * @property {string|null} [specKey] CommoditySpecification specKey
     * @property {IDecimal|null} [basePrice] CommoditySpecification basePrice
     * @property {number|Long|null} [inStock] CommoditySpecification inStock
     * @property {boolean|null} [hasPromotion] CommoditySpecification hasPromotion
     * @property {IDecimal|null} [discount] CommoditySpecification discount
     * @property {string|null} [promotionKey] CommoditySpecification promotionKey
     * @property {string|null} [promotionName] CommoditySpecification promotionName
     */

    /**
     * Constructs a new CommoditySpecification.
     * @exports CommoditySpecification
     * @classdesc Represents a CommoditySpecification.
     * @implements ICommoditySpecification
     * @constructor
     * @param {ICommoditySpecification=} [properties] Properties to set
     */
    function CommoditySpecification(properties) {
        if (properties)
            for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                if (properties[keys[i]] != null)
                    this[keys[i]] = properties[keys[i]];
    }

    /**
     * CommoditySpecification specName.
     * @member {string} specName
     * @memberof CommoditySpecification
     * @instance
     */
    CommoditySpecification.prototype.specName = "";

    /**
     * CommoditySpecification specKey.
     * @member {string} specKey
     * @memberof CommoditySpecification
     * @instance
     */
    CommoditySpecification.prototype.specKey = "";

    /**
     * CommoditySpecification basePrice.
     * @member {IDecimal|null|undefined} basePrice
     * @memberof CommoditySpecification
     * @instance
     */
    CommoditySpecification.prototype.basePrice = null;

    /**
     * CommoditySpecification inStock.
     * @member {number|Long} inStock
     * @memberof CommoditySpecification
     * @instance
     */
    CommoditySpecification.prototype.inStock = $util.Long ? $util.Long.fromBits(0,0,true) : 0;

    /**
     * CommoditySpecification hasPromotion.
     * @member {boolean} hasPromotion
     * @memberof CommoditySpecification
     * @instance
     */
    CommoditySpecification.prototype.hasPromotion = false;

    /**
     * CommoditySpecification discount.
     * @member {IDecimal|null|undefined} discount
     * @memberof CommoditySpecification
     * @instance
     */
    CommoditySpecification.prototype.discount = null;

    /**
     * CommoditySpecification promotionKey.
     * @member {string} promotionKey
     * @memberof CommoditySpecification
     * @instance
     */
    CommoditySpecification.prototype.promotionKey = "";

    /**
     * CommoditySpecification promotionName.
     * @member {string} promotionName
     * @memberof CommoditySpecification
     * @instance
     */
    CommoditySpecification.prototype.promotionName = "";

    /**
     * Creates a new CommoditySpecification instance using the specified properties.
     * @function create
     * @memberof CommoditySpecification
     * @static
     * @param {ICommoditySpecification=} [properties] Properties to set
     * @returns {CommoditySpecification} CommoditySpecification instance
     */
    CommoditySpecification.create = function create(properties) {
        return new CommoditySpecification(properties);
    };

    /**
     * Encodes the specified CommoditySpecification message. Does not implicitly {@link CommoditySpecification.verify|verify} messages.
     * @function encode
     * @memberof CommoditySpecification
     * @static
     * @param {ICommoditySpecification} message CommoditySpecification message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    CommoditySpecification.encode = function encode(message, writer) {
        if (!writer)
            writer = $Writer.create();
        if (message.specName != null && Object.hasOwnProperty.call(message, "specName"))
            writer.uint32(/* id 1, wireType 2 =*/10).string(message.specName);
        if (message.specKey != null && Object.hasOwnProperty.call(message, "specKey"))
            writer.uint32(/* id 2, wireType 2 =*/18).string(message.specKey);
        if (message.basePrice != null && Object.hasOwnProperty.call(message, "basePrice"))
            $root.Decimal.encode(message.basePrice, writer.uint32(/* id 3, wireType 2 =*/26).fork()).ldelim();
        if (message.inStock != null && Object.hasOwnProperty.call(message, "inStock"))
            writer.uint32(/* id 4, wireType 0 =*/32).uint64(message.inStock);
        if (message.hasPromotion != null && Object.hasOwnProperty.call(message, "hasPromotion"))
            writer.uint32(/* id 5, wireType 0 =*/40).bool(message.hasPromotion);
        if (message.discount != null && Object.hasOwnProperty.call(message, "discount"))
            $root.Decimal.encode(message.discount, writer.uint32(/* id 6, wireType 2 =*/50).fork()).ldelim();
        if (message.promotionKey != null && Object.hasOwnProperty.call(message, "promotionKey"))
            writer.uint32(/* id 8, wireType 2 =*/66).string(message.promotionKey);
        if (message.promotionName != null && Object.hasOwnProperty.call(message, "promotionName"))
            writer.uint32(/* id 9, wireType 2 =*/74).string(message.promotionName);
        return writer;
    };

    /**
     * Encodes the specified CommoditySpecification message, length delimited. Does not implicitly {@link CommoditySpecification.verify|verify} messages.
     * @function encodeDelimited
     * @memberof CommoditySpecification
     * @static
     * @param {ICommoditySpecification} message CommoditySpecification message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    CommoditySpecification.encodeDelimited = function encodeDelimited(message, writer) {
        return this.encode(message, writer).ldelim();
    };

    /**
     * Decodes a CommoditySpecification message from the specified reader or buffer.
     * @function decode
     * @memberof CommoditySpecification
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @param {number} [length] Message length if known beforehand
     * @returns {CommoditySpecification} CommoditySpecification
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    CommoditySpecification.decode = function decode(reader, length, error) {
        if (!(reader instanceof $Reader))
            reader = $Reader.create(reader);
        var end = length === undefined ? reader.len : reader.pos + length, message = new $root.CommoditySpecification();
        while (reader.pos < end) {
            var tag = reader.uint32();
            if (tag === error)
                break;
            switch (tag >>> 3) {
            case 1: {
                    message.specName = reader.string();
                    break;
                }
            case 2: {
                    message.specKey = reader.string();
                    break;
                }
            case 3: {
                    message.basePrice = $root.Decimal.decode(reader, reader.uint32());
                    break;
                }
            case 4: {
                    message.inStock = reader.uint64();
                    break;
                }
            case 5: {
                    message.hasPromotion = reader.bool();
                    break;
                }
            case 6: {
                    message.discount = $root.Decimal.decode(reader, reader.uint32());
                    break;
                }
            case 8: {
                    message.promotionKey = reader.string();
                    break;
                }
            case 9: {
                    message.promotionName = reader.string();
                    break;
                }
            default:
                reader.skipType(tag & 7);
                break;
            }
        }
        return message;
    };

    /**
     * Decodes a CommoditySpecification message from the specified reader or buffer, length delimited.
     * @function decodeDelimited
     * @memberof CommoditySpecification
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @returns {CommoditySpecification} CommoditySpecification
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    CommoditySpecification.decodeDelimited = function decodeDelimited(reader) {
        if (!(reader instanceof $Reader))
            reader = new $Reader(reader);
        return this.decode(reader, reader.uint32());
    };

    /**
     * Verifies a CommoditySpecification message.
     * @function verify
     * @memberof CommoditySpecification
     * @static
     * @param {Object.<string,*>} message Plain object to verify
     * @returns {string|null} `null` if valid, otherwise the reason why it is not
     */
    CommoditySpecification.verify = function verify(message) {
        if (typeof message !== "object" || message === null)
            return "object expected";
        if (message.specName != null && message.hasOwnProperty("specName"))
            if (!$util.isString(message.specName))
                return "specName: string expected";
        if (message.specKey != null && message.hasOwnProperty("specKey"))
            if (!$util.isString(message.specKey))
                return "specKey: string expected";
        if (message.basePrice != null && message.hasOwnProperty("basePrice")) {
            var error = $root.Decimal.verify(message.basePrice);
            if (error)
                return "basePrice." + error;
        }
        if (message.inStock != null && message.hasOwnProperty("inStock"))
            if (!$util.isInteger(message.inStock) && !(message.inStock && $util.isInteger(message.inStock.low) && $util.isInteger(message.inStock.high)))
                return "inStock: integer|Long expected";
        if (message.hasPromotion != null && message.hasOwnProperty("hasPromotion"))
            if (typeof message.hasPromotion !== "boolean")
                return "hasPromotion: boolean expected";
        if (message.discount != null && message.hasOwnProperty("discount")) {
            var error = $root.Decimal.verify(message.discount);
            if (error)
                return "discount." + error;
        }
        if (message.promotionKey != null && message.hasOwnProperty("promotionKey"))
            if (!$util.isString(message.promotionKey))
                return "promotionKey: string expected";
        if (message.promotionName != null && message.hasOwnProperty("promotionName"))
            if (!$util.isString(message.promotionName))
                return "promotionName: string expected";
        return null;
    };

    /**
     * Creates a CommoditySpecification message from a plain object. Also converts values to their respective internal types.
     * @function fromObject
     * @memberof CommoditySpecification
     * @static
     * @param {Object.<string,*>} object Plain object
     * @returns {CommoditySpecification} CommoditySpecification
     */
    CommoditySpecification.fromObject = function fromObject(object) {
        if (object instanceof $root.CommoditySpecification)
            return object;
        var message = new $root.CommoditySpecification();
        if (object.specName != null)
            message.specName = String(object.specName);
        if (object.specKey != null)
            message.specKey = String(object.specKey);
        if (object.basePrice != null) {
            if (typeof object.basePrice !== "object")
                throw TypeError(".CommoditySpecification.basePrice: object expected");
            message.basePrice = $root.Decimal.fromObject(object.basePrice);
        }
        if (object.inStock != null)
            if ($util.Long)
                (message.inStock = $util.Long.fromValue(object.inStock)).unsigned = true;
            else if (typeof object.inStock === "string")
                message.inStock = parseInt(object.inStock, 10);
            else if (typeof object.inStock === "number")
                message.inStock = object.inStock;
            else if (typeof object.inStock === "object")
                message.inStock = new $util.LongBits(object.inStock.low >>> 0, object.inStock.high >>> 0).toNumber(true);
        if (object.hasPromotion != null)
            message.hasPromotion = Boolean(object.hasPromotion);
        if (object.discount != null) {
            if (typeof object.discount !== "object")
                throw TypeError(".CommoditySpecification.discount: object expected");
            message.discount = $root.Decimal.fromObject(object.discount);
        }
        if (object.promotionKey != null)
            message.promotionKey = String(object.promotionKey);
        if (object.promotionName != null)
            message.promotionName = String(object.promotionName);
        return message;
    };

    /**
     * Creates a plain object from a CommoditySpecification message. Also converts values to other types if specified.
     * @function toObject
     * @memberof CommoditySpecification
     * @static
     * @param {CommoditySpecification} message CommoditySpecification
     * @param {$protobuf.IConversionOptions} [options] Conversion options
     * @returns {Object.<string,*>} Plain object
     */
    CommoditySpecification.toObject = function toObject(message, options) {
        if (!options)
            options = {};
        var object = {};
        if (options.defaults) {
            object.specName = "";
            object.specKey = "";
            object.basePrice = null;
            if ($util.Long) {
                var long = new $util.Long(0, 0, true);
                object.inStock = options.longs === String ? long.toString() : options.longs === Number ? long.toNumber() : long;
            } else
                object.inStock = options.longs === String ? "0" : 0;
            object.hasPromotion = false;
            object.discount = null;
            object.promotionKey = "";
            object.promotionName = "";
        }
        if (message.specName != null && message.hasOwnProperty("specName"))
            object.specName = message.specName;
        if (message.specKey != null && message.hasOwnProperty("specKey"))
            object.specKey = message.specKey;
        if (message.basePrice != null && message.hasOwnProperty("basePrice"))
            object.basePrice = $root.Decimal.toObject(message.basePrice, options);
        if (message.inStock != null && message.hasOwnProperty("inStock"))
            if (typeof message.inStock === "number")
                object.inStock = options.longs === String ? String(message.inStock) : message.inStock;
            else
                object.inStock = options.longs === String ? $util.Long.prototype.toString.call(message.inStock) : options.longs === Number ? new $util.LongBits(message.inStock.low >>> 0, message.inStock.high >>> 0).toNumber(true) : message.inStock;
        if (message.hasPromotion != null && message.hasOwnProperty("hasPromotion"))
            object.hasPromotion = message.hasPromotion;
        if (message.discount != null && message.hasOwnProperty("discount"))
            object.discount = $root.Decimal.toObject(message.discount, options);
        if (message.promotionKey != null && message.hasOwnProperty("promotionKey"))
            object.promotionKey = message.promotionKey;
        if (message.promotionName != null && message.hasOwnProperty("promotionName"))
            object.promotionName = message.promotionName;
        return object;
    };

    /**
     * Converts this CommoditySpecification to JSON.
     * @function toJSON
     * @memberof CommoditySpecification
     * @instance
     * @returns {Object.<string,*>} JSON object
     */
    CommoditySpecification.prototype.toJSON = function toJSON() {
        return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
    };

    /**
     * Gets the default type url for CommoditySpecification
     * @function getTypeUrl
     * @memberof CommoditySpecification
     * @static
     * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
     * @returns {string} The default type url
     */
    CommoditySpecification.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
        if (typeUrlPrefix === undefined) {
            typeUrlPrefix = "type.googleapis.com";
        }
        return typeUrlPrefix + "/CommoditySpecification";
    };

    return CommoditySpecification;
})();

$root.CommoditySpecDigest = (function() {

    /**
     * Properties of a CommoditySpecDigest.
     * @exports ICommoditySpecDigest
     * @interface ICommoditySpecDigest
     * @property {string|null} [specName] CommoditySpecDigest specName
     * @property {string|null} [specKey] CommoditySpecDigest specKey
     * @property {IDecimal|null} [basePrice] CommoditySpecDigest basePrice
     * @property {IDecimal|null} [cost] CommoditySpecDigest cost
     * @property {number|null} [stock] CommoditySpecDigest stock
     */

    /**
     * Constructs a new CommoditySpecDigest.
     * @exports CommoditySpecDigest
     * @classdesc Represents a CommoditySpecDigest.
     * @implements ICommoditySpecDigest
     * @constructor
     * @param {ICommoditySpecDigest=} [properties] Properties to set
     */
    function CommoditySpecDigest(properties) {
        if (properties)
            for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                if (properties[keys[i]] != null)
                    this[keys[i]] = properties[keys[i]];
    }

    /**
     * CommoditySpecDigest specName.
     * @member {string} specName
     * @memberof CommoditySpecDigest
     * @instance
     */
    CommoditySpecDigest.prototype.specName = "";

    /**
     * CommoditySpecDigest specKey.
     * @member {string} specKey
     * @memberof CommoditySpecDigest
     * @instance
     */
    CommoditySpecDigest.prototype.specKey = "";

    /**
     * CommoditySpecDigest basePrice.
     * @member {IDecimal|null|undefined} basePrice
     * @memberof CommoditySpecDigest
     * @instance
     */
    CommoditySpecDigest.prototype.basePrice = null;

    /**
     * CommoditySpecDigest cost.
     * @member {IDecimal|null|undefined} cost
     * @memberof CommoditySpecDigest
     * @instance
     */
    CommoditySpecDigest.prototype.cost = null;

    /**
     * CommoditySpecDigest stock.
     * @member {number} stock
     * @memberof CommoditySpecDigest
     * @instance
     */
    CommoditySpecDigest.prototype.stock = 0;

    /**
     * Creates a new CommoditySpecDigest instance using the specified properties.
     * @function create
     * @memberof CommoditySpecDigest
     * @static
     * @param {ICommoditySpecDigest=} [properties] Properties to set
     * @returns {CommoditySpecDigest} CommoditySpecDigest instance
     */
    CommoditySpecDigest.create = function create(properties) {
        return new CommoditySpecDigest(properties);
    };

    /**
     * Encodes the specified CommoditySpecDigest message. Does not implicitly {@link CommoditySpecDigest.verify|verify} messages.
     * @function encode
     * @memberof CommoditySpecDigest
     * @static
     * @param {ICommoditySpecDigest} message CommoditySpecDigest message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    CommoditySpecDigest.encode = function encode(message, writer) {
        if (!writer)
            writer = $Writer.create();
        if (message.specName != null && Object.hasOwnProperty.call(message, "specName"))
            writer.uint32(/* id 1, wireType 2 =*/10).string(message.specName);
        if (message.specKey != null && Object.hasOwnProperty.call(message, "specKey"))
            writer.uint32(/* id 2, wireType 2 =*/18).string(message.specKey);
        if (message.basePrice != null && Object.hasOwnProperty.call(message, "basePrice"))
            $root.Decimal.encode(message.basePrice, writer.uint32(/* id 3, wireType 2 =*/26).fork()).ldelim();
        if (message.cost != null && Object.hasOwnProperty.call(message, "cost"))
            $root.Decimal.encode(message.cost, writer.uint32(/* id 4, wireType 2 =*/34).fork()).ldelim();
        if (message.stock != null && Object.hasOwnProperty.call(message, "stock"))
            writer.uint32(/* id 5, wireType 0 =*/40).uint32(message.stock);
        return writer;
    };

    /**
     * Encodes the specified CommoditySpecDigest message, length delimited. Does not implicitly {@link CommoditySpecDigest.verify|verify} messages.
     * @function encodeDelimited
     * @memberof CommoditySpecDigest
     * @static
     * @param {ICommoditySpecDigest} message CommoditySpecDigest message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    CommoditySpecDigest.encodeDelimited = function encodeDelimited(message, writer) {
        return this.encode(message, writer).ldelim();
    };

    /**
     * Decodes a CommoditySpecDigest message from the specified reader or buffer.
     * @function decode
     * @memberof CommoditySpecDigest
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @param {number} [length] Message length if known beforehand
     * @returns {CommoditySpecDigest} CommoditySpecDigest
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    CommoditySpecDigest.decode = function decode(reader, length, error) {
        if (!(reader instanceof $Reader))
            reader = $Reader.create(reader);
        var end = length === undefined ? reader.len : reader.pos + length, message = new $root.CommoditySpecDigest();
        while (reader.pos < end) {
            var tag = reader.uint32();
            if (tag === error)
                break;
            switch (tag >>> 3) {
            case 1: {
                    message.specName = reader.string();
                    break;
                }
            case 2: {
                    message.specKey = reader.string();
                    break;
                }
            case 3: {
                    message.basePrice = $root.Decimal.decode(reader, reader.uint32());
                    break;
                }
            case 4: {
                    message.cost = $root.Decimal.decode(reader, reader.uint32());
                    break;
                }
            case 5: {
                    message.stock = reader.uint32();
                    break;
                }
            default:
                reader.skipType(tag & 7);
                break;
            }
        }
        return message;
    };

    /**
     * Decodes a CommoditySpecDigest message from the specified reader or buffer, length delimited.
     * @function decodeDelimited
     * @memberof CommoditySpecDigest
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @returns {CommoditySpecDigest} CommoditySpecDigest
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    CommoditySpecDigest.decodeDelimited = function decodeDelimited(reader) {
        if (!(reader instanceof $Reader))
            reader = new $Reader(reader);
        return this.decode(reader, reader.uint32());
    };

    /**
     * Verifies a CommoditySpecDigest message.
     * @function verify
     * @memberof CommoditySpecDigest
     * @static
     * @param {Object.<string,*>} message Plain object to verify
     * @returns {string|null} `null` if valid, otherwise the reason why it is not
     */
    CommoditySpecDigest.verify = function verify(message) {
        if (typeof message !== "object" || message === null)
            return "object expected";
        if (message.specName != null && message.hasOwnProperty("specName"))
            if (!$util.isString(message.specName))
                return "specName: string expected";
        if (message.specKey != null && message.hasOwnProperty("specKey"))
            if (!$util.isString(message.specKey))
                return "specKey: string expected";
        if (message.basePrice != null && message.hasOwnProperty("basePrice")) {
            var error = $root.Decimal.verify(message.basePrice);
            if (error)
                return "basePrice." + error;
        }
        if (message.cost != null && message.hasOwnProperty("cost")) {
            var error = $root.Decimal.verify(message.cost);
            if (error)
                return "cost." + error;
        }
        if (message.stock != null && message.hasOwnProperty("stock"))
            if (!$util.isInteger(message.stock))
                return "stock: integer expected";
        return null;
    };

    /**
     * Creates a CommoditySpecDigest message from a plain object. Also converts values to their respective internal types.
     * @function fromObject
     * @memberof CommoditySpecDigest
     * @static
     * @param {Object.<string,*>} object Plain object
     * @returns {CommoditySpecDigest} CommoditySpecDigest
     */
    CommoditySpecDigest.fromObject = function fromObject(object) {
        if (object instanceof $root.CommoditySpecDigest)
            return object;
        var message = new $root.CommoditySpecDigest();
        if (object.specName != null)
            message.specName = String(object.specName);
        if (object.specKey != null)
            message.specKey = String(object.specKey);
        if (object.basePrice != null) {
            if (typeof object.basePrice !== "object")
                throw TypeError(".CommoditySpecDigest.basePrice: object expected");
            message.basePrice = $root.Decimal.fromObject(object.basePrice);
        }
        if (object.cost != null) {
            if (typeof object.cost !== "object")
                throw TypeError(".CommoditySpecDigest.cost: object expected");
            message.cost = $root.Decimal.fromObject(object.cost);
        }
        if (object.stock != null)
            message.stock = object.stock >>> 0;
        return message;
    };

    /**
     * Creates a plain object from a CommoditySpecDigest message. Also converts values to other types if specified.
     * @function toObject
     * @memberof CommoditySpecDigest
     * @static
     * @param {CommoditySpecDigest} message CommoditySpecDigest
     * @param {$protobuf.IConversionOptions} [options] Conversion options
     * @returns {Object.<string,*>} Plain object
     */
    CommoditySpecDigest.toObject = function toObject(message, options) {
        if (!options)
            options = {};
        var object = {};
        if (options.defaults) {
            object.specName = "";
            object.specKey = "";
            object.basePrice = null;
            object.cost = null;
            object.stock = 0;
        }
        if (message.specName != null && message.hasOwnProperty("specName"))
            object.specName = message.specName;
        if (message.specKey != null && message.hasOwnProperty("specKey"))
            object.specKey = message.specKey;
        if (message.basePrice != null && message.hasOwnProperty("basePrice"))
            object.basePrice = $root.Decimal.toObject(message.basePrice, options);
        if (message.cost != null && message.hasOwnProperty("cost"))
            object.cost = $root.Decimal.toObject(message.cost, options);
        if (message.stock != null && message.hasOwnProperty("stock"))
            object.stock = message.stock;
        return object;
    };

    /**
     * Converts this CommoditySpecDigest to JSON.
     * @function toJSON
     * @memberof CommoditySpecDigest
     * @instance
     * @returns {Object.<string,*>} JSON object
     */
    CommoditySpecDigest.prototype.toJSON = function toJSON() {
        return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
    };

    /**
     * Gets the default type url for CommoditySpecDigest
     * @function getTypeUrl
     * @memberof CommoditySpecDigest
     * @static
     * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
     * @returns {string} The default type url
     */
    CommoditySpecDigest.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
        if (typeUrlPrefix === undefined) {
            typeUrlPrefix = "type.googleapis.com";
        }
        return typeUrlPrefix + "/CommoditySpecDigest";
    };

    return CommoditySpecDigest;
})();

$root.CommoditySpecDigestResponse = (function() {

    /**
     * Properties of a CommoditySpecDigestResponse.
     * @exports ICommoditySpecDigestResponse
     * @interface ICommoditySpecDigestResponse
     * @property {Array.<ICommoditySpecDigest>|null} [digests] CommoditySpecDigestResponse digests
     */

    /**
     * Constructs a new CommoditySpecDigestResponse.
     * @exports CommoditySpecDigestResponse
     * @classdesc Represents a CommoditySpecDigestResponse.
     * @implements ICommoditySpecDigestResponse
     * @constructor
     * @param {ICommoditySpecDigestResponse=} [properties] Properties to set
     */
    function CommoditySpecDigestResponse(properties) {
        this.digests = [];
        if (properties)
            for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                if (properties[keys[i]] != null)
                    this[keys[i]] = properties[keys[i]];
    }

    /**
     * CommoditySpecDigestResponse digests.
     * @member {Array.<ICommoditySpecDigest>} digests
     * @memberof CommoditySpecDigestResponse
     * @instance
     */
    CommoditySpecDigestResponse.prototype.digests = $util.emptyArray;

    /**
     * Creates a new CommoditySpecDigestResponse instance using the specified properties.
     * @function create
     * @memberof CommoditySpecDigestResponse
     * @static
     * @param {ICommoditySpecDigestResponse=} [properties] Properties to set
     * @returns {CommoditySpecDigestResponse} CommoditySpecDigestResponse instance
     */
    CommoditySpecDigestResponse.create = function create(properties) {
        return new CommoditySpecDigestResponse(properties);
    };

    /**
     * Encodes the specified CommoditySpecDigestResponse message. Does not implicitly {@link CommoditySpecDigestResponse.verify|verify} messages.
     * @function encode
     * @memberof CommoditySpecDigestResponse
     * @static
     * @param {ICommoditySpecDigestResponse} message CommoditySpecDigestResponse message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    CommoditySpecDigestResponse.encode = function encode(message, writer) {
        if (!writer)
            writer = $Writer.create();
        if (message.digests != null && message.digests.length)
            for (var i = 0; i < message.digests.length; ++i)
                $root.CommoditySpecDigest.encode(message.digests[i], writer.uint32(/* id 1, wireType 2 =*/10).fork()).ldelim();
        return writer;
    };

    /**
     * Encodes the specified CommoditySpecDigestResponse message, length delimited. Does not implicitly {@link CommoditySpecDigestResponse.verify|verify} messages.
     * @function encodeDelimited
     * @memberof CommoditySpecDigestResponse
     * @static
     * @param {ICommoditySpecDigestResponse} message CommoditySpecDigestResponse message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    CommoditySpecDigestResponse.encodeDelimited = function encodeDelimited(message, writer) {
        return this.encode(message, writer).ldelim();
    };

    /**
     * Decodes a CommoditySpecDigestResponse message from the specified reader or buffer.
     * @function decode
     * @memberof CommoditySpecDigestResponse
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @param {number} [length] Message length if known beforehand
     * @returns {CommoditySpecDigestResponse} CommoditySpecDigestResponse
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    CommoditySpecDigestResponse.decode = function decode(reader, length, error) {
        if (!(reader instanceof $Reader))
            reader = $Reader.create(reader);
        var end = length === undefined ? reader.len : reader.pos + length, message = new $root.CommoditySpecDigestResponse();
        while (reader.pos < end) {
            var tag = reader.uint32();
            if (tag === error)
                break;
            switch (tag >>> 3) {
            case 1: {
                    if (!(message.digests && message.digests.length))
                        message.digests = [];
                    message.digests.push($root.CommoditySpecDigest.decode(reader, reader.uint32()));
                    break;
                }
            default:
                reader.skipType(tag & 7);
                break;
            }
        }
        return message;
    };

    /**
     * Decodes a CommoditySpecDigestResponse message from the specified reader or buffer, length delimited.
     * @function decodeDelimited
     * @memberof CommoditySpecDigestResponse
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @returns {CommoditySpecDigestResponse} CommoditySpecDigestResponse
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    CommoditySpecDigestResponse.decodeDelimited = function decodeDelimited(reader) {
        if (!(reader instanceof $Reader))
            reader = new $Reader(reader);
        return this.decode(reader, reader.uint32());
    };

    /**
     * Verifies a CommoditySpecDigestResponse message.
     * @function verify
     * @memberof CommoditySpecDigestResponse
     * @static
     * @param {Object.<string,*>} message Plain object to verify
     * @returns {string|null} `null` if valid, otherwise the reason why it is not
     */
    CommoditySpecDigestResponse.verify = function verify(message) {
        if (typeof message !== "object" || message === null)
            return "object expected";
        if (message.digests != null && message.hasOwnProperty("digests")) {
            if (!Array.isArray(message.digests))
                return "digests: array expected";
            for (var i = 0; i < message.digests.length; ++i) {
                var error = $root.CommoditySpecDigest.verify(message.digests[i]);
                if (error)
                    return "digests." + error;
            }
        }
        return null;
    };

    /**
     * Creates a CommoditySpecDigestResponse message from a plain object. Also converts values to their respective internal types.
     * @function fromObject
     * @memberof CommoditySpecDigestResponse
     * @static
     * @param {Object.<string,*>} object Plain object
     * @returns {CommoditySpecDigestResponse} CommoditySpecDigestResponse
     */
    CommoditySpecDigestResponse.fromObject = function fromObject(object) {
        if (object instanceof $root.CommoditySpecDigestResponse)
            return object;
        var message = new $root.CommoditySpecDigestResponse();
        if (object.digests) {
            if (!Array.isArray(object.digests))
                throw TypeError(".CommoditySpecDigestResponse.digests: array expected");
            message.digests = [];
            for (var i = 0; i < object.digests.length; ++i) {
                if (typeof object.digests[i] !== "object")
                    throw TypeError(".CommoditySpecDigestResponse.digests: object expected");
                message.digests[i] = $root.CommoditySpecDigest.fromObject(object.digests[i]);
            }
        }
        return message;
    };

    /**
     * Creates a plain object from a CommoditySpecDigestResponse message. Also converts values to other types if specified.
     * @function toObject
     * @memberof CommoditySpecDigestResponse
     * @static
     * @param {CommoditySpecDigestResponse} message CommoditySpecDigestResponse
     * @param {$protobuf.IConversionOptions} [options] Conversion options
     * @returns {Object.<string,*>} Plain object
     */
    CommoditySpecDigestResponse.toObject = function toObject(message, options) {
        if (!options)
            options = {};
        var object = {};
        if (options.arrays || options.defaults)
            object.digests = [];
        if (message.digests && message.digests.length) {
            object.digests = [];
            for (var j = 0; j < message.digests.length; ++j)
                object.digests[j] = $root.CommoditySpecDigest.toObject(message.digests[j], options);
        }
        return object;
    };

    /**
     * Converts this CommoditySpecDigestResponse to JSON.
     * @function toJSON
     * @memberof CommoditySpecDigestResponse
     * @instance
     * @returns {Object.<string,*>} JSON object
     */
    CommoditySpecDigestResponse.prototype.toJSON = function toJSON() {
        return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
    };

    /**
     * Gets the default type url for CommoditySpecDigestResponse
     * @function getTypeUrl
     * @memberof CommoditySpecDigestResponse
     * @static
     * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
     * @returns {string} The default type url
     */
    CommoditySpecDigestResponse.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
        if (typeUrlPrefix === undefined) {
            typeUrlPrefix = "type.googleapis.com";
        }
        return typeUrlPrefix + "/CommoditySpecDigestResponse";
    };

    return CommoditySpecDigestResponse;
})();

$root.CommodityDetailResponse = (function() {

    /**
     * Properties of a CommodityDetailResponse.
     * @exports ICommodityDetailResponse
     * @interface ICommodityDetailResponse
     * @property {Array.<ICommoditySpecification>|null} [specs] CommodityDetailResponse specs
     * @property {string|null} [detail] CommodityDetailResponse detail
     * @property {string|null} [bannerURI] CommodityDetailResponse bannerURI
     * @property {string|null} [producer] CommodityDetailResponse producer
     * @property {number|Long|null} [createTime] CommodityDetailResponse createTime
     */

    /**
     * Constructs a new CommodityDetailResponse.
     * @exports CommodityDetailResponse
     * @classdesc all information about a specific commodity
     * @implements ICommodityDetailResponse
     * @constructor
     * @param {ICommodityDetailResponse=} [properties] Properties to set
     */
    function CommodityDetailResponse(properties) {
        this.specs = [];
        if (properties)
            for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                if (properties[keys[i]] != null)
                    this[keys[i]] = properties[keys[i]];
    }

    /**
     * CommodityDetailResponse specs.
     * @member {Array.<ICommoditySpecification>} specs
     * @memberof CommodityDetailResponse
     * @instance
     */
    CommodityDetailResponse.prototype.specs = $util.emptyArray;

    /**
     * CommodityDetailResponse detail.
     * @member {string} detail
     * @memberof CommodityDetailResponse
     * @instance
     */
    CommodityDetailResponse.prototype.detail = "";

    /**
     * CommodityDetailResponse bannerURI.
     * @member {string} bannerURI
     * @memberof CommodityDetailResponse
     * @instance
     */
    CommodityDetailResponse.prototype.bannerURI = "";

    /**
     * CommodityDetailResponse producer.
     * @member {string} producer
     * @memberof CommodityDetailResponse
     * @instance
     */
    CommodityDetailResponse.prototype.producer = "";

    /**
     * CommodityDetailResponse createTime.
     * @member {number|Long} createTime
     * @memberof CommodityDetailResponse
     * @instance
     */
    CommodityDetailResponse.prototype.createTime = $util.Long ? $util.Long.fromBits(0,0,true) : 0;

    /**
     * Creates a new CommodityDetailResponse instance using the specified properties.
     * @function create
     * @memberof CommodityDetailResponse
     * @static
     * @param {ICommodityDetailResponse=} [properties] Properties to set
     * @returns {CommodityDetailResponse} CommodityDetailResponse instance
     */
    CommodityDetailResponse.create = function create(properties) {
        return new CommodityDetailResponse(properties);
    };

    /**
     * Encodes the specified CommodityDetailResponse message. Does not implicitly {@link CommodityDetailResponse.verify|verify} messages.
     * @function encode
     * @memberof CommodityDetailResponse
     * @static
     * @param {ICommodityDetailResponse} message CommodityDetailResponse message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    CommodityDetailResponse.encode = function encode(message, writer) {
        if (!writer)
            writer = $Writer.create();
        if (message.specs != null && message.specs.length)
            for (var i = 0; i < message.specs.length; ++i)
                $root.CommoditySpecification.encode(message.specs[i], writer.uint32(/* id 1, wireType 2 =*/10).fork()).ldelim();
        if (message.detail != null && Object.hasOwnProperty.call(message, "detail"))
            writer.uint32(/* id 2, wireType 2 =*/18).string(message.detail);
        if (message.bannerURI != null && Object.hasOwnProperty.call(message, "bannerURI"))
            writer.uint32(/* id 3, wireType 2 =*/26).string(message.bannerURI);
        if (message.producer != null && Object.hasOwnProperty.call(message, "producer"))
            writer.uint32(/* id 4, wireType 2 =*/34).string(message.producer);
        if (message.createTime != null && Object.hasOwnProperty.call(message, "createTime"))
            writer.uint32(/* id 5, wireType 0 =*/40).uint64(message.createTime);
        return writer;
    };

    /**
     * Encodes the specified CommodityDetailResponse message, length delimited. Does not implicitly {@link CommodityDetailResponse.verify|verify} messages.
     * @function encodeDelimited
     * @memberof CommodityDetailResponse
     * @static
     * @param {ICommodityDetailResponse} message CommodityDetailResponse message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    CommodityDetailResponse.encodeDelimited = function encodeDelimited(message, writer) {
        return this.encode(message, writer).ldelim();
    };

    /**
     * Decodes a CommodityDetailResponse message from the specified reader or buffer.
     * @function decode
     * @memberof CommodityDetailResponse
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @param {number} [length] Message length if known beforehand
     * @returns {CommodityDetailResponse} CommodityDetailResponse
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    CommodityDetailResponse.decode = function decode(reader, length, error) {
        if (!(reader instanceof $Reader))
            reader = $Reader.create(reader);
        var end = length === undefined ? reader.len : reader.pos + length, message = new $root.CommodityDetailResponse();
        while (reader.pos < end) {
            var tag = reader.uint32();
            if (tag === error)
                break;
            switch (tag >>> 3) {
            case 1: {
                    if (!(message.specs && message.specs.length))
                        message.specs = [];
                    message.specs.push($root.CommoditySpecification.decode(reader, reader.uint32()));
                    break;
                }
            case 2: {
                    message.detail = reader.string();
                    break;
                }
            case 3: {
                    message.bannerURI = reader.string();
                    break;
                }
            case 4: {
                    message.producer = reader.string();
                    break;
                }
            case 5: {
                    message.createTime = reader.uint64();
                    break;
                }
            default:
                reader.skipType(tag & 7);
                break;
            }
        }
        return message;
    };

    /**
     * Decodes a CommodityDetailResponse message from the specified reader or buffer, length delimited.
     * @function decodeDelimited
     * @memberof CommodityDetailResponse
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @returns {CommodityDetailResponse} CommodityDetailResponse
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    CommodityDetailResponse.decodeDelimited = function decodeDelimited(reader) {
        if (!(reader instanceof $Reader))
            reader = new $Reader(reader);
        return this.decode(reader, reader.uint32());
    };

    /**
     * Verifies a CommodityDetailResponse message.
     * @function verify
     * @memberof CommodityDetailResponse
     * @static
     * @param {Object.<string,*>} message Plain object to verify
     * @returns {string|null} `null` if valid, otherwise the reason why it is not
     */
    CommodityDetailResponse.verify = function verify(message) {
        if (typeof message !== "object" || message === null)
            return "object expected";
        if (message.specs != null && message.hasOwnProperty("specs")) {
            if (!Array.isArray(message.specs))
                return "specs: array expected";
            for (var i = 0; i < message.specs.length; ++i) {
                var error = $root.CommoditySpecification.verify(message.specs[i]);
                if (error)
                    return "specs." + error;
            }
        }
        if (message.detail != null && message.hasOwnProperty("detail"))
            if (!$util.isString(message.detail))
                return "detail: string expected";
        if (message.bannerURI != null && message.hasOwnProperty("bannerURI"))
            if (!$util.isString(message.bannerURI))
                return "bannerURI: string expected";
        if (message.producer != null && message.hasOwnProperty("producer"))
            if (!$util.isString(message.producer))
                return "producer: string expected";
        if (message.createTime != null && message.hasOwnProperty("createTime"))
            if (!$util.isInteger(message.createTime) && !(message.createTime && $util.isInteger(message.createTime.low) && $util.isInteger(message.createTime.high)))
                return "createTime: integer|Long expected";
        return null;
    };

    /**
     * Creates a CommodityDetailResponse message from a plain object. Also converts values to their respective internal types.
     * @function fromObject
     * @memberof CommodityDetailResponse
     * @static
     * @param {Object.<string,*>} object Plain object
     * @returns {CommodityDetailResponse} CommodityDetailResponse
     */
    CommodityDetailResponse.fromObject = function fromObject(object) {
        if (object instanceof $root.CommodityDetailResponse)
            return object;
        var message = new $root.CommodityDetailResponse();
        if (object.specs) {
            if (!Array.isArray(object.specs))
                throw TypeError(".CommodityDetailResponse.specs: array expected");
            message.specs = [];
            for (var i = 0; i < object.specs.length; ++i) {
                if (typeof object.specs[i] !== "object")
                    throw TypeError(".CommodityDetailResponse.specs: object expected");
                message.specs[i] = $root.CommoditySpecification.fromObject(object.specs[i]);
            }
        }
        if (object.detail != null)
            message.detail = String(object.detail);
        if (object.bannerURI != null)
            message.bannerURI = String(object.bannerURI);
        if (object.producer != null)
            message.producer = String(object.producer);
        if (object.createTime != null)
            if ($util.Long)
                (message.createTime = $util.Long.fromValue(object.createTime)).unsigned = true;
            else if (typeof object.createTime === "string")
                message.createTime = parseInt(object.createTime, 10);
            else if (typeof object.createTime === "number")
                message.createTime = object.createTime;
            else if (typeof object.createTime === "object")
                message.createTime = new $util.LongBits(object.createTime.low >>> 0, object.createTime.high >>> 0).toNumber(true);
        return message;
    };

    /**
     * Creates a plain object from a CommodityDetailResponse message. Also converts values to other types if specified.
     * @function toObject
     * @memberof CommodityDetailResponse
     * @static
     * @param {CommodityDetailResponse} message CommodityDetailResponse
     * @param {$protobuf.IConversionOptions} [options] Conversion options
     * @returns {Object.<string,*>} Plain object
     */
    CommodityDetailResponse.toObject = function toObject(message, options) {
        if (!options)
            options = {};
        var object = {};
        if (options.arrays || options.defaults)
            object.specs = [];
        if (options.defaults) {
            object.detail = "";
            object.bannerURI = "";
            object.producer = "";
            if ($util.Long) {
                var long = new $util.Long(0, 0, true);
                object.createTime = options.longs === String ? long.toString() : options.longs === Number ? long.toNumber() : long;
            } else
                object.createTime = options.longs === String ? "0" : 0;
        }
        if (message.specs && message.specs.length) {
            object.specs = [];
            for (var j = 0; j < message.specs.length; ++j)
                object.specs[j] = $root.CommoditySpecification.toObject(message.specs[j], options);
        }
        if (message.detail != null && message.hasOwnProperty("detail"))
            object.detail = message.detail;
        if (message.bannerURI != null && message.hasOwnProperty("bannerURI"))
            object.bannerURI = message.bannerURI;
        if (message.producer != null && message.hasOwnProperty("producer"))
            object.producer = message.producer;
        if (message.createTime != null && message.hasOwnProperty("createTime"))
            if (typeof message.createTime === "number")
                object.createTime = options.longs === String ? String(message.createTime) : message.createTime;
            else
                object.createTime = options.longs === String ? $util.Long.prototype.toString.call(message.createTime) : options.longs === Number ? new $util.LongBits(message.createTime.low >>> 0, message.createTime.high >>> 0).toNumber(true) : message.createTime;
        return object;
    };

    /**
     * Converts this CommodityDetailResponse to JSON.
     * @function toJSON
     * @memberof CommodityDetailResponse
     * @instance
     * @returns {Object.<string,*>} JSON object
     */
    CommodityDetailResponse.prototype.toJSON = function toJSON() {
        return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
    };

    /**
     * Gets the default type url for CommodityDetailResponse
     * @function getTypeUrl
     * @memberof CommodityDetailResponse
     * @static
     * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
     * @returns {string} The default type url
     */
    CommodityDetailResponse.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
        if (typeUrlPrefix === undefined) {
            typeUrlPrefix = "type.googleapis.com";
        }
        return typeUrlPrefix + "/CommodityDetailResponse";
    };

    return CommodityDetailResponse;
})();

$root.CommodityBriefResponse = (function() {

    /**
     * Properties of a CommodityBriefResponse.
     * @exports ICommodityBriefResponse
     * @interface ICommodityBriefResponse
     * @property {Array.<ICommodityBriefInfo>|null} [briefs] CommodityBriefResponse briefs
     */

    /**
     * Constructs a new CommodityBriefResponse.
     * @exports CommodityBriefResponse
     * @classdesc brief commodity information, only name, one specification, uri,
     * a low resolution image uri and key to detail information
     * @implements ICommodityBriefResponse
     * @constructor
     * @param {ICommodityBriefResponse=} [properties] Properties to set
     */
    function CommodityBriefResponse(properties) {
        this.briefs = [];
        if (properties)
            for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                if (properties[keys[i]] != null)
                    this[keys[i]] = properties[keys[i]];
    }

    /**
     * CommodityBriefResponse briefs.
     * @member {Array.<ICommodityBriefInfo>} briefs
     * @memberof CommodityBriefResponse
     * @instance
     */
    CommodityBriefResponse.prototype.briefs = $util.emptyArray;

    /**
     * Creates a new CommodityBriefResponse instance using the specified properties.
     * @function create
     * @memberof CommodityBriefResponse
     * @static
     * @param {ICommodityBriefResponse=} [properties] Properties to set
     * @returns {CommodityBriefResponse} CommodityBriefResponse instance
     */
    CommodityBriefResponse.create = function create(properties) {
        return new CommodityBriefResponse(properties);
    };

    /**
     * Encodes the specified CommodityBriefResponse message. Does not implicitly {@link CommodityBriefResponse.verify|verify} messages.
     * @function encode
     * @memberof CommodityBriefResponse
     * @static
     * @param {ICommodityBriefResponse} message CommodityBriefResponse message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    CommodityBriefResponse.encode = function encode(message, writer) {
        if (!writer)
            writer = $Writer.create();
        if (message.briefs != null && message.briefs.length)
            for (var i = 0; i < message.briefs.length; ++i)
                $root.CommodityBriefInfo.encode(message.briefs[i], writer.uint32(/* id 1, wireType 2 =*/10).fork()).ldelim();
        return writer;
    };

    /**
     * Encodes the specified CommodityBriefResponse message, length delimited. Does not implicitly {@link CommodityBriefResponse.verify|verify} messages.
     * @function encodeDelimited
     * @memberof CommodityBriefResponse
     * @static
     * @param {ICommodityBriefResponse} message CommodityBriefResponse message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    CommodityBriefResponse.encodeDelimited = function encodeDelimited(message, writer) {
        return this.encode(message, writer).ldelim();
    };

    /**
     * Decodes a CommodityBriefResponse message from the specified reader or buffer.
     * @function decode
     * @memberof CommodityBriefResponse
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @param {number} [length] Message length if known beforehand
     * @returns {CommodityBriefResponse} CommodityBriefResponse
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    CommodityBriefResponse.decode = function decode(reader, length, error) {
        if (!(reader instanceof $Reader))
            reader = $Reader.create(reader);
        var end = length === undefined ? reader.len : reader.pos + length, message = new $root.CommodityBriefResponse();
        while (reader.pos < end) {
            var tag = reader.uint32();
            if (tag === error)
                break;
            switch (tag >>> 3) {
            case 1: {
                    if (!(message.briefs && message.briefs.length))
                        message.briefs = [];
                    message.briefs.push($root.CommodityBriefInfo.decode(reader, reader.uint32()));
                    break;
                }
            default:
                reader.skipType(tag & 7);
                break;
            }
        }
        return message;
    };

    /**
     * Decodes a CommodityBriefResponse message from the specified reader or buffer, length delimited.
     * @function decodeDelimited
     * @memberof CommodityBriefResponse
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @returns {CommodityBriefResponse} CommodityBriefResponse
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    CommodityBriefResponse.decodeDelimited = function decodeDelimited(reader) {
        if (!(reader instanceof $Reader))
            reader = new $Reader(reader);
        return this.decode(reader, reader.uint32());
    };

    /**
     * Verifies a CommodityBriefResponse message.
     * @function verify
     * @memberof CommodityBriefResponse
     * @static
     * @param {Object.<string,*>} message Plain object to verify
     * @returns {string|null} `null` if valid, otherwise the reason why it is not
     */
    CommodityBriefResponse.verify = function verify(message) {
        if (typeof message !== "object" || message === null)
            return "object expected";
        if (message.briefs != null && message.hasOwnProperty("briefs")) {
            if (!Array.isArray(message.briefs))
                return "briefs: array expected";
            for (var i = 0; i < message.briefs.length; ++i) {
                var error = $root.CommodityBriefInfo.verify(message.briefs[i]);
                if (error)
                    return "briefs." + error;
            }
        }
        return null;
    };

    /**
     * Creates a CommodityBriefResponse message from a plain object. Also converts values to their respective internal types.
     * @function fromObject
     * @memberof CommodityBriefResponse
     * @static
     * @param {Object.<string,*>} object Plain object
     * @returns {CommodityBriefResponse} CommodityBriefResponse
     */
    CommodityBriefResponse.fromObject = function fromObject(object) {
        if (object instanceof $root.CommodityBriefResponse)
            return object;
        var message = new $root.CommodityBriefResponse();
        if (object.briefs) {
            if (!Array.isArray(object.briefs))
                throw TypeError(".CommodityBriefResponse.briefs: array expected");
            message.briefs = [];
            for (var i = 0; i < object.briefs.length; ++i) {
                if (typeof object.briefs[i] !== "object")
                    throw TypeError(".CommodityBriefResponse.briefs: object expected");
                message.briefs[i] = $root.CommodityBriefInfo.fromObject(object.briefs[i]);
            }
        }
        return message;
    };

    /**
     * Creates a plain object from a CommodityBriefResponse message. Also converts values to other types if specified.
     * @function toObject
     * @memberof CommodityBriefResponse
     * @static
     * @param {CommodityBriefResponse} message CommodityBriefResponse
     * @param {$protobuf.IConversionOptions} [options] Conversion options
     * @returns {Object.<string,*>} Plain object
     */
    CommodityBriefResponse.toObject = function toObject(message, options) {
        if (!options)
            options = {};
        var object = {};
        if (options.arrays || options.defaults)
            object.briefs = [];
        if (message.briefs && message.briefs.length) {
            object.briefs = [];
            for (var j = 0; j < message.briefs.length; ++j)
                object.briefs[j] = $root.CommodityBriefInfo.toObject(message.briefs[j], options);
        }
        return object;
    };

    /**
     * Converts this CommodityBriefResponse to JSON.
     * @function toJSON
     * @memberof CommodityBriefResponse
     * @instance
     * @returns {Object.<string,*>} JSON object
     */
    CommodityBriefResponse.prototype.toJSON = function toJSON() {
        return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
    };

    /**
     * Gets the default type url for CommodityBriefResponse
     * @function getTypeUrl
     * @memberof CommodityBriefResponse
     * @static
     * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
     * @returns {string} The default type url
     */
    CommodityBriefResponse.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
        if (typeUrlPrefix === undefined) {
            typeUrlPrefix = "type.googleapis.com";
        }
        return typeUrlPrefix + "/CommodityBriefResponse";
    };

    return CommodityBriefResponse;
})();

$root.CommodityBriefWithStateResponse = (function() {

    /**
     * Properties of a CommodityBriefWithStateResponse.
     * @exports ICommodityBriefWithStateResponse
     * @interface ICommodityBriefWithStateResponse
     * @property {boolean|null} [more] CommodityBriefWithStateResponse more
     * @property {Array.<ICommodityBriefInfo>|null} [briefs] CommodityBriefWithStateResponse briefs
     */

    /**
     * Constructs a new CommodityBriefWithStateResponse.
     * @exports CommodityBriefWithStateResponse
     * @classdesc Represents a CommodityBriefWithStateResponse.
     * @implements ICommodityBriefWithStateResponse
     * @constructor
     * @param {ICommodityBriefWithStateResponse=} [properties] Properties to set
     */
    function CommodityBriefWithStateResponse(properties) {
        this.briefs = [];
        if (properties)
            for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                if (properties[keys[i]] != null)
                    this[keys[i]] = properties[keys[i]];
    }

    /**
     * CommodityBriefWithStateResponse more.
     * @member {boolean} more
     * @memberof CommodityBriefWithStateResponse
     * @instance
     */
    CommodityBriefWithStateResponse.prototype.more = false;

    /**
     * CommodityBriefWithStateResponse briefs.
     * @member {Array.<ICommodityBriefInfo>} briefs
     * @memberof CommodityBriefWithStateResponse
     * @instance
     */
    CommodityBriefWithStateResponse.prototype.briefs = $util.emptyArray;

    /**
     * Creates a new CommodityBriefWithStateResponse instance using the specified properties.
     * @function create
     * @memberof CommodityBriefWithStateResponse
     * @static
     * @param {ICommodityBriefWithStateResponse=} [properties] Properties to set
     * @returns {CommodityBriefWithStateResponse} CommodityBriefWithStateResponse instance
     */
    CommodityBriefWithStateResponse.create = function create(properties) {
        return new CommodityBriefWithStateResponse(properties);
    };

    /**
     * Encodes the specified CommodityBriefWithStateResponse message. Does not implicitly {@link CommodityBriefWithStateResponse.verify|verify} messages.
     * @function encode
     * @memberof CommodityBriefWithStateResponse
     * @static
     * @param {ICommodityBriefWithStateResponse} message CommodityBriefWithStateResponse message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    CommodityBriefWithStateResponse.encode = function encode(message, writer) {
        if (!writer)
            writer = $Writer.create();
        if (message.more != null && Object.hasOwnProperty.call(message, "more"))
            writer.uint32(/* id 1, wireType 0 =*/8).bool(message.more);
        if (message.briefs != null && message.briefs.length)
            for (var i = 0; i < message.briefs.length; ++i)
                $root.CommodityBriefInfo.encode(message.briefs[i], writer.uint32(/* id 2, wireType 2 =*/18).fork()).ldelim();
        return writer;
    };

    /**
     * Encodes the specified CommodityBriefWithStateResponse message, length delimited. Does not implicitly {@link CommodityBriefWithStateResponse.verify|verify} messages.
     * @function encodeDelimited
     * @memberof CommodityBriefWithStateResponse
     * @static
     * @param {ICommodityBriefWithStateResponse} message CommodityBriefWithStateResponse message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    CommodityBriefWithStateResponse.encodeDelimited = function encodeDelimited(message, writer) {
        return this.encode(message, writer).ldelim();
    };

    /**
     * Decodes a CommodityBriefWithStateResponse message from the specified reader or buffer.
     * @function decode
     * @memberof CommodityBriefWithStateResponse
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @param {number} [length] Message length if known beforehand
     * @returns {CommodityBriefWithStateResponse} CommodityBriefWithStateResponse
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    CommodityBriefWithStateResponse.decode = function decode(reader, length, error) {
        if (!(reader instanceof $Reader))
            reader = $Reader.create(reader);
        var end = length === undefined ? reader.len : reader.pos + length, message = new $root.CommodityBriefWithStateResponse();
        while (reader.pos < end) {
            var tag = reader.uint32();
            if (tag === error)
                break;
            switch (tag >>> 3) {
            case 1: {
                    message.more = reader.bool();
                    break;
                }
            case 2: {
                    if (!(message.briefs && message.briefs.length))
                        message.briefs = [];
                    message.briefs.push($root.CommodityBriefInfo.decode(reader, reader.uint32()));
                    break;
                }
            default:
                reader.skipType(tag & 7);
                break;
            }
        }
        return message;
    };

    /**
     * Decodes a CommodityBriefWithStateResponse message from the specified reader or buffer, length delimited.
     * @function decodeDelimited
     * @memberof CommodityBriefWithStateResponse
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @returns {CommodityBriefWithStateResponse} CommodityBriefWithStateResponse
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    CommodityBriefWithStateResponse.decodeDelimited = function decodeDelimited(reader) {
        if (!(reader instanceof $Reader))
            reader = new $Reader(reader);
        return this.decode(reader, reader.uint32());
    };

    /**
     * Verifies a CommodityBriefWithStateResponse message.
     * @function verify
     * @memberof CommodityBriefWithStateResponse
     * @static
     * @param {Object.<string,*>} message Plain object to verify
     * @returns {string|null} `null` if valid, otherwise the reason why it is not
     */
    CommodityBriefWithStateResponse.verify = function verify(message) {
        if (typeof message !== "object" || message === null)
            return "object expected";
        if (message.more != null && message.hasOwnProperty("more"))
            if (typeof message.more !== "boolean")
                return "more: boolean expected";
        if (message.briefs != null && message.hasOwnProperty("briefs")) {
            if (!Array.isArray(message.briefs))
                return "briefs: array expected";
            for (var i = 0; i < message.briefs.length; ++i) {
                var error = $root.CommodityBriefInfo.verify(message.briefs[i]);
                if (error)
                    return "briefs." + error;
            }
        }
        return null;
    };

    /**
     * Creates a CommodityBriefWithStateResponse message from a plain object. Also converts values to their respective internal types.
     * @function fromObject
     * @memberof CommodityBriefWithStateResponse
     * @static
     * @param {Object.<string,*>} object Plain object
     * @returns {CommodityBriefWithStateResponse} CommodityBriefWithStateResponse
     */
    CommodityBriefWithStateResponse.fromObject = function fromObject(object) {
        if (object instanceof $root.CommodityBriefWithStateResponse)
            return object;
        var message = new $root.CommodityBriefWithStateResponse();
        if (object.more != null)
            message.more = Boolean(object.more);
        if (object.briefs) {
            if (!Array.isArray(object.briefs))
                throw TypeError(".CommodityBriefWithStateResponse.briefs: array expected");
            message.briefs = [];
            for (var i = 0; i < object.briefs.length; ++i) {
                if (typeof object.briefs[i] !== "object")
                    throw TypeError(".CommodityBriefWithStateResponse.briefs: object expected");
                message.briefs[i] = $root.CommodityBriefInfo.fromObject(object.briefs[i]);
            }
        }
        return message;
    };

    /**
     * Creates a plain object from a CommodityBriefWithStateResponse message. Also converts values to other types if specified.
     * @function toObject
     * @memberof CommodityBriefWithStateResponse
     * @static
     * @param {CommodityBriefWithStateResponse} message CommodityBriefWithStateResponse
     * @param {$protobuf.IConversionOptions} [options] Conversion options
     * @returns {Object.<string,*>} Plain object
     */
    CommodityBriefWithStateResponse.toObject = function toObject(message, options) {
        if (!options)
            options = {};
        var object = {};
        if (options.arrays || options.defaults)
            object.briefs = [];
        if (options.defaults)
            object.more = false;
        if (message.more != null && message.hasOwnProperty("more"))
            object.more = message.more;
        if (message.briefs && message.briefs.length) {
            object.briefs = [];
            for (var j = 0; j < message.briefs.length; ++j)
                object.briefs[j] = $root.CommodityBriefInfo.toObject(message.briefs[j], options);
        }
        return object;
    };

    /**
     * Converts this CommodityBriefWithStateResponse to JSON.
     * @function toJSON
     * @memberof CommodityBriefWithStateResponse
     * @instance
     * @returns {Object.<string,*>} JSON object
     */
    CommodityBriefWithStateResponse.prototype.toJSON = function toJSON() {
        return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
    };

    /**
     * Gets the default type url for CommodityBriefWithStateResponse
     * @function getTypeUrl
     * @memberof CommodityBriefWithStateResponse
     * @static
     * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
     * @returns {string} The default type url
     */
    CommodityBriefWithStateResponse.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
        if (typeUrlPrefix === undefined) {
            typeUrlPrefix = "type.googleapis.com";
        }
        return typeUrlPrefix + "/CommodityBriefWithStateResponse";
    };

    return CommodityBriefWithStateResponse;
})();

$root.CommodityDigestInfo = (function() {

    /**
     * Properties of a CommodityDigestInfo.
     * @exports ICommodityDigestInfo
     * @interface ICommodityDigestInfo
     * @property {string|null} [commodityName] CommodityDigestInfo commodityName
     * @property {string|null} [commodityKey] CommodityDigestInfo commodityKey
     * @property {string|null} [briefURI] CommodityDigestInfo briefURI
     * @property {string|null} [bannerURI] CommodityDigestInfo bannerURI
     */

    /**
     * Constructs a new CommodityDigestInfo.
     * @exports CommodityDigestInfo
     * @classdesc Represents a CommodityDigestInfo.
     * @implements ICommodityDigestInfo
     * @constructor
     * @param {ICommodityDigestInfo=} [properties] Properties to set
     */
    function CommodityDigestInfo(properties) {
        if (properties)
            for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                if (properties[keys[i]] != null)
                    this[keys[i]] = properties[keys[i]];
    }

    /**
     * CommodityDigestInfo commodityName.
     * @member {string} commodityName
     * @memberof CommodityDigestInfo
     * @instance
     */
    CommodityDigestInfo.prototype.commodityName = "";

    /**
     * CommodityDigestInfo commodityKey.
     * @member {string} commodityKey
     * @memberof CommodityDigestInfo
     * @instance
     */
    CommodityDigestInfo.prototype.commodityKey = "";

    /**
     * CommodityDigestInfo briefURI.
     * @member {string} briefURI
     * @memberof CommodityDigestInfo
     * @instance
     */
    CommodityDigestInfo.prototype.briefURI = "";

    /**
     * CommodityDigestInfo bannerURI.
     * @member {string} bannerURI
     * @memberof CommodityDigestInfo
     * @instance
     */
    CommodityDigestInfo.prototype.bannerURI = "";

    /**
     * Creates a new CommodityDigestInfo instance using the specified properties.
     * @function create
     * @memberof CommodityDigestInfo
     * @static
     * @param {ICommodityDigestInfo=} [properties] Properties to set
     * @returns {CommodityDigestInfo} CommodityDigestInfo instance
     */
    CommodityDigestInfo.create = function create(properties) {
        return new CommodityDigestInfo(properties);
    };

    /**
     * Encodes the specified CommodityDigestInfo message. Does not implicitly {@link CommodityDigestInfo.verify|verify} messages.
     * @function encode
     * @memberof CommodityDigestInfo
     * @static
     * @param {ICommodityDigestInfo} message CommodityDigestInfo message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    CommodityDigestInfo.encode = function encode(message, writer) {
        if (!writer)
            writer = $Writer.create();
        if (message.commodityName != null && Object.hasOwnProperty.call(message, "commodityName"))
            writer.uint32(/* id 1, wireType 2 =*/10).string(message.commodityName);
        if (message.commodityKey != null && Object.hasOwnProperty.call(message, "commodityKey"))
            writer.uint32(/* id 2, wireType 2 =*/18).string(message.commodityKey);
        if (message.briefURI != null && Object.hasOwnProperty.call(message, "briefURI"))
            writer.uint32(/* id 3, wireType 2 =*/26).string(message.briefURI);
        if (message.bannerURI != null && Object.hasOwnProperty.call(message, "bannerURI"))
            writer.uint32(/* id 4, wireType 2 =*/34).string(message.bannerURI);
        return writer;
    };

    /**
     * Encodes the specified CommodityDigestInfo message, length delimited. Does not implicitly {@link CommodityDigestInfo.verify|verify} messages.
     * @function encodeDelimited
     * @memberof CommodityDigestInfo
     * @static
     * @param {ICommodityDigestInfo} message CommodityDigestInfo message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    CommodityDigestInfo.encodeDelimited = function encodeDelimited(message, writer) {
        return this.encode(message, writer).ldelim();
    };

    /**
     * Decodes a CommodityDigestInfo message from the specified reader or buffer.
     * @function decode
     * @memberof CommodityDigestInfo
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @param {number} [length] Message length if known beforehand
     * @returns {CommodityDigestInfo} CommodityDigestInfo
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    CommodityDigestInfo.decode = function decode(reader, length, error) {
        if (!(reader instanceof $Reader))
            reader = $Reader.create(reader);
        var end = length === undefined ? reader.len : reader.pos + length, message = new $root.CommodityDigestInfo();
        while (reader.pos < end) {
            var tag = reader.uint32();
            if (tag === error)
                break;
            switch (tag >>> 3) {
            case 1: {
                    message.commodityName = reader.string();
                    break;
                }
            case 2: {
                    message.commodityKey = reader.string();
                    break;
                }
            case 3: {
                    message.briefURI = reader.string();
                    break;
                }
            case 4: {
                    message.bannerURI = reader.string();
                    break;
                }
            default:
                reader.skipType(tag & 7);
                break;
            }
        }
        return message;
    };

    /**
     * Decodes a CommodityDigestInfo message from the specified reader or buffer, length delimited.
     * @function decodeDelimited
     * @memberof CommodityDigestInfo
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @returns {CommodityDigestInfo} CommodityDigestInfo
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    CommodityDigestInfo.decodeDelimited = function decodeDelimited(reader) {
        if (!(reader instanceof $Reader))
            reader = new $Reader(reader);
        return this.decode(reader, reader.uint32());
    };

    /**
     * Verifies a CommodityDigestInfo message.
     * @function verify
     * @memberof CommodityDigestInfo
     * @static
     * @param {Object.<string,*>} message Plain object to verify
     * @returns {string|null} `null` if valid, otherwise the reason why it is not
     */
    CommodityDigestInfo.verify = function verify(message) {
        if (typeof message !== "object" || message === null)
            return "object expected";
        if (message.commodityName != null && message.hasOwnProperty("commodityName"))
            if (!$util.isString(message.commodityName))
                return "commodityName: string expected";
        if (message.commodityKey != null && message.hasOwnProperty("commodityKey"))
            if (!$util.isString(message.commodityKey))
                return "commodityKey: string expected";
        if (message.briefURI != null && message.hasOwnProperty("briefURI"))
            if (!$util.isString(message.briefURI))
                return "briefURI: string expected";
        if (message.bannerURI != null && message.hasOwnProperty("bannerURI"))
            if (!$util.isString(message.bannerURI))
                return "bannerURI: string expected";
        return null;
    };

    /**
     * Creates a CommodityDigestInfo message from a plain object. Also converts values to their respective internal types.
     * @function fromObject
     * @memberof CommodityDigestInfo
     * @static
     * @param {Object.<string,*>} object Plain object
     * @returns {CommodityDigestInfo} CommodityDigestInfo
     */
    CommodityDigestInfo.fromObject = function fromObject(object) {
        if (object instanceof $root.CommodityDigestInfo)
            return object;
        var message = new $root.CommodityDigestInfo();
        if (object.commodityName != null)
            message.commodityName = String(object.commodityName);
        if (object.commodityKey != null)
            message.commodityKey = String(object.commodityKey);
        if (object.briefURI != null)
            message.briefURI = String(object.briefURI);
        if (object.bannerURI != null)
            message.bannerURI = String(object.bannerURI);
        return message;
    };

    /**
     * Creates a plain object from a CommodityDigestInfo message. Also converts values to other types if specified.
     * @function toObject
     * @memberof CommodityDigestInfo
     * @static
     * @param {CommodityDigestInfo} message CommodityDigestInfo
     * @param {$protobuf.IConversionOptions} [options] Conversion options
     * @returns {Object.<string,*>} Plain object
     */
    CommodityDigestInfo.toObject = function toObject(message, options) {
        if (!options)
            options = {};
        var object = {};
        if (options.defaults) {
            object.commodityName = "";
            object.commodityKey = "";
            object.briefURI = "";
            object.bannerURI = "";
        }
        if (message.commodityName != null && message.hasOwnProperty("commodityName"))
            object.commodityName = message.commodityName;
        if (message.commodityKey != null && message.hasOwnProperty("commodityKey"))
            object.commodityKey = message.commodityKey;
        if (message.briefURI != null && message.hasOwnProperty("briefURI"))
            object.briefURI = message.briefURI;
        if (message.bannerURI != null && message.hasOwnProperty("bannerURI"))
            object.bannerURI = message.bannerURI;
        return object;
    };

    /**
     * Converts this CommodityDigestInfo to JSON.
     * @function toJSON
     * @memberof CommodityDigestInfo
     * @instance
     * @returns {Object.<string,*>} JSON object
     */
    CommodityDigestInfo.prototype.toJSON = function toJSON() {
        return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
    };

    /**
     * Gets the default type url for CommodityDigestInfo
     * @function getTypeUrl
     * @memberof CommodityDigestInfo
     * @static
     * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
     * @returns {string} The default type url
     */
    CommodityDigestInfo.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
        if (typeUrlPrefix === undefined) {
            typeUrlPrefix = "type.googleapis.com";
        }
        return typeUrlPrefix + "/CommodityDigestInfo";
    };

    return CommodityDigestInfo;
})();

$root.CommodityDigestWithStateResponse = (function() {

    /**
     * Properties of a CommodityDigestWithStateResponse.
     * @exports ICommodityDigestWithStateResponse
     * @interface ICommodityDigestWithStateResponse
     * @property {boolean|null} [more] CommodityDigestWithStateResponse more
     * @property {Array.<ICommodityDigestInfo>|null} [digests] CommodityDigestWithStateResponse digests
     */

    /**
     * Constructs a new CommodityDigestWithStateResponse.
     * @exports CommodityDigestWithStateResponse
     * @classdesc Represents a CommodityDigestWithStateResponse.
     * @implements ICommodityDigestWithStateResponse
     * @constructor
     * @param {ICommodityDigestWithStateResponse=} [properties] Properties to set
     */
    function CommodityDigestWithStateResponse(properties) {
        this.digests = [];
        if (properties)
            for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                if (properties[keys[i]] != null)
                    this[keys[i]] = properties[keys[i]];
    }

    /**
     * CommodityDigestWithStateResponse more.
     * @member {boolean} more
     * @memberof CommodityDigestWithStateResponse
     * @instance
     */
    CommodityDigestWithStateResponse.prototype.more = false;

    /**
     * CommodityDigestWithStateResponse digests.
     * @member {Array.<ICommodityDigestInfo>} digests
     * @memberof CommodityDigestWithStateResponse
     * @instance
     */
    CommodityDigestWithStateResponse.prototype.digests = $util.emptyArray;

    /**
     * Creates a new CommodityDigestWithStateResponse instance using the specified properties.
     * @function create
     * @memberof CommodityDigestWithStateResponse
     * @static
     * @param {ICommodityDigestWithStateResponse=} [properties] Properties to set
     * @returns {CommodityDigestWithStateResponse} CommodityDigestWithStateResponse instance
     */
    CommodityDigestWithStateResponse.create = function create(properties) {
        return new CommodityDigestWithStateResponse(properties);
    };

    /**
     * Encodes the specified CommodityDigestWithStateResponse message. Does not implicitly {@link CommodityDigestWithStateResponse.verify|verify} messages.
     * @function encode
     * @memberof CommodityDigestWithStateResponse
     * @static
     * @param {ICommodityDigestWithStateResponse} message CommodityDigestWithStateResponse message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    CommodityDigestWithStateResponse.encode = function encode(message, writer) {
        if (!writer)
            writer = $Writer.create();
        if (message.more != null && Object.hasOwnProperty.call(message, "more"))
            writer.uint32(/* id 1, wireType 0 =*/8).bool(message.more);
        if (message.digests != null && message.digests.length)
            for (var i = 0; i < message.digests.length; ++i)
                $root.CommodityDigestInfo.encode(message.digests[i], writer.uint32(/* id 2, wireType 2 =*/18).fork()).ldelim();
        return writer;
    };

    /**
     * Encodes the specified CommodityDigestWithStateResponse message, length delimited. Does not implicitly {@link CommodityDigestWithStateResponse.verify|verify} messages.
     * @function encodeDelimited
     * @memberof CommodityDigestWithStateResponse
     * @static
     * @param {ICommodityDigestWithStateResponse} message CommodityDigestWithStateResponse message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    CommodityDigestWithStateResponse.encodeDelimited = function encodeDelimited(message, writer) {
        return this.encode(message, writer).ldelim();
    };

    /**
     * Decodes a CommodityDigestWithStateResponse message from the specified reader or buffer.
     * @function decode
     * @memberof CommodityDigestWithStateResponse
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @param {number} [length] Message length if known beforehand
     * @returns {CommodityDigestWithStateResponse} CommodityDigestWithStateResponse
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    CommodityDigestWithStateResponse.decode = function decode(reader, length, error) {
        if (!(reader instanceof $Reader))
            reader = $Reader.create(reader);
        var end = length === undefined ? reader.len : reader.pos + length, message = new $root.CommodityDigestWithStateResponse();
        while (reader.pos < end) {
            var tag = reader.uint32();
            if (tag === error)
                break;
            switch (tag >>> 3) {
            case 1: {
                    message.more = reader.bool();
                    break;
                }
            case 2: {
                    if (!(message.digests && message.digests.length))
                        message.digests = [];
                    message.digests.push($root.CommodityDigestInfo.decode(reader, reader.uint32()));
                    break;
                }
            default:
                reader.skipType(tag & 7);
                break;
            }
        }
        return message;
    };

    /**
     * Decodes a CommodityDigestWithStateResponse message from the specified reader or buffer, length delimited.
     * @function decodeDelimited
     * @memberof CommodityDigestWithStateResponse
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @returns {CommodityDigestWithStateResponse} CommodityDigestWithStateResponse
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    CommodityDigestWithStateResponse.decodeDelimited = function decodeDelimited(reader) {
        if (!(reader instanceof $Reader))
            reader = new $Reader(reader);
        return this.decode(reader, reader.uint32());
    };

    /**
     * Verifies a CommodityDigestWithStateResponse message.
     * @function verify
     * @memberof CommodityDigestWithStateResponse
     * @static
     * @param {Object.<string,*>} message Plain object to verify
     * @returns {string|null} `null` if valid, otherwise the reason why it is not
     */
    CommodityDigestWithStateResponse.verify = function verify(message) {
        if (typeof message !== "object" || message === null)
            return "object expected";
        if (message.more != null && message.hasOwnProperty("more"))
            if (typeof message.more !== "boolean")
                return "more: boolean expected";
        if (message.digests != null && message.hasOwnProperty("digests")) {
            if (!Array.isArray(message.digests))
                return "digests: array expected";
            for (var i = 0; i < message.digests.length; ++i) {
                var error = $root.CommodityDigestInfo.verify(message.digests[i]);
                if (error)
                    return "digests." + error;
            }
        }
        return null;
    };

    /**
     * Creates a CommodityDigestWithStateResponse message from a plain object. Also converts values to their respective internal types.
     * @function fromObject
     * @memberof CommodityDigestWithStateResponse
     * @static
     * @param {Object.<string,*>} object Plain object
     * @returns {CommodityDigestWithStateResponse} CommodityDigestWithStateResponse
     */
    CommodityDigestWithStateResponse.fromObject = function fromObject(object) {
        if (object instanceof $root.CommodityDigestWithStateResponse)
            return object;
        var message = new $root.CommodityDigestWithStateResponse();
        if (object.more != null)
            message.more = Boolean(object.more);
        if (object.digests) {
            if (!Array.isArray(object.digests))
                throw TypeError(".CommodityDigestWithStateResponse.digests: array expected");
            message.digests = [];
            for (var i = 0; i < object.digests.length; ++i) {
                if (typeof object.digests[i] !== "object")
                    throw TypeError(".CommodityDigestWithStateResponse.digests: object expected");
                message.digests[i] = $root.CommodityDigestInfo.fromObject(object.digests[i]);
            }
        }
        return message;
    };

    /**
     * Creates a plain object from a CommodityDigestWithStateResponse message. Also converts values to other types if specified.
     * @function toObject
     * @memberof CommodityDigestWithStateResponse
     * @static
     * @param {CommodityDigestWithStateResponse} message CommodityDigestWithStateResponse
     * @param {$protobuf.IConversionOptions} [options] Conversion options
     * @returns {Object.<string,*>} Plain object
     */
    CommodityDigestWithStateResponse.toObject = function toObject(message, options) {
        if (!options)
            options = {};
        var object = {};
        if (options.arrays || options.defaults)
            object.digests = [];
        if (options.defaults)
            object.more = false;
        if (message.more != null && message.hasOwnProperty("more"))
            object.more = message.more;
        if (message.digests && message.digests.length) {
            object.digests = [];
            for (var j = 0; j < message.digests.length; ++j)
                object.digests[j] = $root.CommodityDigestInfo.toObject(message.digests[j], options);
        }
        return object;
    };

    /**
     * Converts this CommodityDigestWithStateResponse to JSON.
     * @function toJSON
     * @memberof CommodityDigestWithStateResponse
     * @instance
     * @returns {Object.<string,*>} JSON object
     */
    CommodityDigestWithStateResponse.prototype.toJSON = function toJSON() {
        return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
    };

    /**
     * Gets the default type url for CommodityDigestWithStateResponse
     * @function getTypeUrl
     * @memberof CommodityDigestWithStateResponse
     * @static
     * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
     * @returns {string} The default type url
     */
    CommodityDigestWithStateResponse.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
        if (typeUrlPrefix === undefined) {
            typeUrlPrefix = "type.googleapis.com";
        }
        return typeUrlPrefix + "/CommodityDigestWithStateResponse";
    };

    return CommodityDigestWithStateResponse;
})();

$root.CommodityHistoryRequest = (function() {

    /**
     * Properties of a CommodityHistoryRequest.
     * @exports ICommodityHistoryRequest
     * @interface ICommodityHistoryRequest
     * @property {string|null} [credential] CommodityHistoryRequest credential
     * @property {number|null} [offset] CommodityHistoryRequest offset
     * @property {number|null} [amount] CommodityHistoryRequest amount
     */

    /**
     * Constructs a new CommodityHistoryRequest.
     * @exports CommodityHistoryRequest
     * @classdesc Represents a CommodityHistoryRequest.
     * @implements ICommodityHistoryRequest
     * @constructor
     * @param {ICommodityHistoryRequest=} [properties] Properties to set
     */
    function CommodityHistoryRequest(properties) {
        if (properties)
            for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                if (properties[keys[i]] != null)
                    this[keys[i]] = properties[keys[i]];
    }

    /**
     * CommodityHistoryRequest credential.
     * @member {string} credential
     * @memberof CommodityHistoryRequest
     * @instance
     */
    CommodityHistoryRequest.prototype.credential = "";

    /**
     * CommodityHistoryRequest offset.
     * @member {number} offset
     * @memberof CommodityHistoryRequest
     * @instance
     */
    CommodityHistoryRequest.prototype.offset = 0;

    /**
     * CommodityHistoryRequest amount.
     * @member {number} amount
     * @memberof CommodityHistoryRequest
     * @instance
     */
    CommodityHistoryRequest.prototype.amount = 0;

    /**
     * Creates a new CommodityHistoryRequest instance using the specified properties.
     * @function create
     * @memberof CommodityHistoryRequest
     * @static
     * @param {ICommodityHistoryRequest=} [properties] Properties to set
     * @returns {CommodityHistoryRequest} CommodityHistoryRequest instance
     */
    CommodityHistoryRequest.create = function create(properties) {
        return new CommodityHistoryRequest(properties);
    };

    /**
     * Encodes the specified CommodityHistoryRequest message. Does not implicitly {@link CommodityHistoryRequest.verify|verify} messages.
     * @function encode
     * @memberof CommodityHistoryRequest
     * @static
     * @param {ICommodityHistoryRequest} message CommodityHistoryRequest message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    CommodityHistoryRequest.encode = function encode(message, writer) {
        if (!writer)
            writer = $Writer.create();
        if (message.credential != null && Object.hasOwnProperty.call(message, "credential"))
            writer.uint32(/* id 1, wireType 2 =*/10).string(message.credential);
        if (message.offset != null && Object.hasOwnProperty.call(message, "offset"))
            writer.uint32(/* id 2, wireType 0 =*/16).uint32(message.offset);
        if (message.amount != null && Object.hasOwnProperty.call(message, "amount"))
            writer.uint32(/* id 3, wireType 0 =*/24).uint32(message.amount);
        return writer;
    };

    /**
     * Encodes the specified CommodityHistoryRequest message, length delimited. Does not implicitly {@link CommodityHistoryRequest.verify|verify} messages.
     * @function encodeDelimited
     * @memberof CommodityHistoryRequest
     * @static
     * @param {ICommodityHistoryRequest} message CommodityHistoryRequest message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    CommodityHistoryRequest.encodeDelimited = function encodeDelimited(message, writer) {
        return this.encode(message, writer).ldelim();
    };

    /**
     * Decodes a CommodityHistoryRequest message from the specified reader or buffer.
     * @function decode
     * @memberof CommodityHistoryRequest
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @param {number} [length] Message length if known beforehand
     * @returns {CommodityHistoryRequest} CommodityHistoryRequest
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    CommodityHistoryRequest.decode = function decode(reader, length, error) {
        if (!(reader instanceof $Reader))
            reader = $Reader.create(reader);
        var end = length === undefined ? reader.len : reader.pos + length, message = new $root.CommodityHistoryRequest();
        while (reader.pos < end) {
            var tag = reader.uint32();
            if (tag === error)
                break;
            switch (tag >>> 3) {
            case 1: {
                    message.credential = reader.string();
                    break;
                }
            case 2: {
                    message.offset = reader.uint32();
                    break;
                }
            case 3: {
                    message.amount = reader.uint32();
                    break;
                }
            default:
                reader.skipType(tag & 7);
                break;
            }
        }
        return message;
    };

    /**
     * Decodes a CommodityHistoryRequest message from the specified reader or buffer, length delimited.
     * @function decodeDelimited
     * @memberof CommodityHistoryRequest
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @returns {CommodityHistoryRequest} CommodityHistoryRequest
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    CommodityHistoryRequest.decodeDelimited = function decodeDelimited(reader) {
        if (!(reader instanceof $Reader))
            reader = new $Reader(reader);
        return this.decode(reader, reader.uint32());
    };

    /**
     * Verifies a CommodityHistoryRequest message.
     * @function verify
     * @memberof CommodityHistoryRequest
     * @static
     * @param {Object.<string,*>} message Plain object to verify
     * @returns {string|null} `null` if valid, otherwise the reason why it is not
     */
    CommodityHistoryRequest.verify = function verify(message) {
        if (typeof message !== "object" || message === null)
            return "object expected";
        if (message.credential != null && message.hasOwnProperty("credential"))
            if (!$util.isString(message.credential))
                return "credential: string expected";
        if (message.offset != null && message.hasOwnProperty("offset"))
            if (!$util.isInteger(message.offset))
                return "offset: integer expected";
        if (message.amount != null && message.hasOwnProperty("amount"))
            if (!$util.isInteger(message.amount))
                return "amount: integer expected";
        return null;
    };

    /**
     * Creates a CommodityHistoryRequest message from a plain object. Also converts values to their respective internal types.
     * @function fromObject
     * @memberof CommodityHistoryRequest
     * @static
     * @param {Object.<string,*>} object Plain object
     * @returns {CommodityHistoryRequest} CommodityHistoryRequest
     */
    CommodityHistoryRequest.fromObject = function fromObject(object) {
        if (object instanceof $root.CommodityHistoryRequest)
            return object;
        var message = new $root.CommodityHistoryRequest();
        if (object.credential != null)
            message.credential = String(object.credential);
        if (object.offset != null)
            message.offset = object.offset >>> 0;
        if (object.amount != null)
            message.amount = object.amount >>> 0;
        return message;
    };

    /**
     * Creates a plain object from a CommodityHistoryRequest message. Also converts values to other types if specified.
     * @function toObject
     * @memberof CommodityHistoryRequest
     * @static
     * @param {CommodityHistoryRequest} message CommodityHistoryRequest
     * @param {$protobuf.IConversionOptions} [options] Conversion options
     * @returns {Object.<string,*>} Plain object
     */
    CommodityHistoryRequest.toObject = function toObject(message, options) {
        if (!options)
            options = {};
        var object = {};
        if (options.defaults) {
            object.credential = "";
            object.offset = 0;
            object.amount = 0;
        }
        if (message.credential != null && message.hasOwnProperty("credential"))
            object.credential = message.credential;
        if (message.offset != null && message.hasOwnProperty("offset"))
            object.offset = message.offset;
        if (message.amount != null && message.hasOwnProperty("amount"))
            object.amount = message.amount;
        return object;
    };

    /**
     * Converts this CommodityHistoryRequest to JSON.
     * @function toJSON
     * @memberof CommodityHistoryRequest
     * @instance
     * @returns {Object.<string,*>} JSON object
     */
    CommodityHistoryRequest.prototype.toJSON = function toJSON() {
        return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
    };

    /**
     * Gets the default type url for CommodityHistoryRequest
     * @function getTypeUrl
     * @memberof CommodityHistoryRequest
     * @static
     * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
     * @returns {string} The default type url
     */
    CommodityHistoryRequest.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
        if (typeUrlPrefix === undefined) {
            typeUrlPrefix = "type.googleapis.com";
        }
        return typeUrlPrefix + "/CommodityHistoryRequest";
    };

    return CommodityHistoryRequest;
})();

$root.CommodityDetailRecord = (function() {

    /**
     * Properties of a CommodityDetailRecord.
     * @exports ICommodityDetailRecord
     * @interface ICommodityDetailRecord
     * @property {string|null} [specKey] CommodityDetailRecord specKey
     * @property {string|null} [commodityName] CommodityDetailRecord commodityName
     * @property {string|null} [specName] CommodityDetailRecord specName
     * @property {IDecimal|null} [cost] CommodityDetailRecord cost
     * @property {IDecimal|null} [basePrice] CommodityDetailRecord basePrice
     * @property {number|Long|null} [dueTime] CommodityDetailRecord dueTime
     */

    /**
     * Constructs a new CommodityDetailRecord.
     * @exports CommodityDetailRecord
     * @classdesc Represents a CommodityDetailRecord.
     * @implements ICommodityDetailRecord
     * @constructor
     * @param {ICommodityDetailRecord=} [properties] Properties to set
     */
    function CommodityDetailRecord(properties) {
        if (properties)
            for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                if (properties[keys[i]] != null)
                    this[keys[i]] = properties[keys[i]];
    }

    /**
     * CommodityDetailRecord specKey.
     * @member {string} specKey
     * @memberof CommodityDetailRecord
     * @instance
     */
    CommodityDetailRecord.prototype.specKey = "";

    /**
     * CommodityDetailRecord commodityName.
     * @member {string} commodityName
     * @memberof CommodityDetailRecord
     * @instance
     */
    CommodityDetailRecord.prototype.commodityName = "";

    /**
     * CommodityDetailRecord specName.
     * @member {string} specName
     * @memberof CommodityDetailRecord
     * @instance
     */
    CommodityDetailRecord.prototype.specName = "";

    /**
     * CommodityDetailRecord cost.
     * @member {IDecimal|null|undefined} cost
     * @memberof CommodityDetailRecord
     * @instance
     */
    CommodityDetailRecord.prototype.cost = null;

    /**
     * CommodityDetailRecord basePrice.
     * @member {IDecimal|null|undefined} basePrice
     * @memberof CommodityDetailRecord
     * @instance
     */
    CommodityDetailRecord.prototype.basePrice = null;

    /**
     * CommodityDetailRecord dueTime.
     * @member {number|Long} dueTime
     * @memberof CommodityDetailRecord
     * @instance
     */
    CommodityDetailRecord.prototype.dueTime = $util.Long ? $util.Long.fromBits(0,0,true) : 0;

    /**
     * Creates a new CommodityDetailRecord instance using the specified properties.
     * @function create
     * @memberof CommodityDetailRecord
     * @static
     * @param {ICommodityDetailRecord=} [properties] Properties to set
     * @returns {CommodityDetailRecord} CommodityDetailRecord instance
     */
    CommodityDetailRecord.create = function create(properties) {
        return new CommodityDetailRecord(properties);
    };

    /**
     * Encodes the specified CommodityDetailRecord message. Does not implicitly {@link CommodityDetailRecord.verify|verify} messages.
     * @function encode
     * @memberof CommodityDetailRecord
     * @static
     * @param {ICommodityDetailRecord} message CommodityDetailRecord message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    CommodityDetailRecord.encode = function encode(message, writer) {
        if (!writer)
            writer = $Writer.create();
        if (message.specKey != null && Object.hasOwnProperty.call(message, "specKey"))
            writer.uint32(/* id 1, wireType 2 =*/10).string(message.specKey);
        if (message.commodityName != null && Object.hasOwnProperty.call(message, "commodityName"))
            writer.uint32(/* id 2, wireType 2 =*/18).string(message.commodityName);
        if (message.specName != null && Object.hasOwnProperty.call(message, "specName"))
            writer.uint32(/* id 3, wireType 2 =*/26).string(message.specName);
        if (message.cost != null && Object.hasOwnProperty.call(message, "cost"))
            $root.Decimal.encode(message.cost, writer.uint32(/* id 4, wireType 2 =*/34).fork()).ldelim();
        if (message.basePrice != null && Object.hasOwnProperty.call(message, "basePrice"))
            $root.Decimal.encode(message.basePrice, writer.uint32(/* id 5, wireType 2 =*/42).fork()).ldelim();
        if (message.dueTime != null && Object.hasOwnProperty.call(message, "dueTime"))
            writer.uint32(/* id 6, wireType 0 =*/48).uint64(message.dueTime);
        return writer;
    };

    /**
     * Encodes the specified CommodityDetailRecord message, length delimited. Does not implicitly {@link CommodityDetailRecord.verify|verify} messages.
     * @function encodeDelimited
     * @memberof CommodityDetailRecord
     * @static
     * @param {ICommodityDetailRecord} message CommodityDetailRecord message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    CommodityDetailRecord.encodeDelimited = function encodeDelimited(message, writer) {
        return this.encode(message, writer).ldelim();
    };

    /**
     * Decodes a CommodityDetailRecord message from the specified reader or buffer.
     * @function decode
     * @memberof CommodityDetailRecord
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @param {number} [length] Message length if known beforehand
     * @returns {CommodityDetailRecord} CommodityDetailRecord
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    CommodityDetailRecord.decode = function decode(reader, length, error) {
        if (!(reader instanceof $Reader))
            reader = $Reader.create(reader);
        var end = length === undefined ? reader.len : reader.pos + length, message = new $root.CommodityDetailRecord();
        while (reader.pos < end) {
            var tag = reader.uint32();
            if (tag === error)
                break;
            switch (tag >>> 3) {
            case 1: {
                    message.specKey = reader.string();
                    break;
                }
            case 2: {
                    message.commodityName = reader.string();
                    break;
                }
            case 3: {
                    message.specName = reader.string();
                    break;
                }
            case 4: {
                    message.cost = $root.Decimal.decode(reader, reader.uint32());
                    break;
                }
            case 5: {
                    message.basePrice = $root.Decimal.decode(reader, reader.uint32());
                    break;
                }
            case 6: {
                    message.dueTime = reader.uint64();
                    break;
                }
            default:
                reader.skipType(tag & 7);
                break;
            }
        }
        return message;
    };

    /**
     * Decodes a CommodityDetailRecord message from the specified reader or buffer, length delimited.
     * @function decodeDelimited
     * @memberof CommodityDetailRecord
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @returns {CommodityDetailRecord} CommodityDetailRecord
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    CommodityDetailRecord.decodeDelimited = function decodeDelimited(reader) {
        if (!(reader instanceof $Reader))
            reader = new $Reader(reader);
        return this.decode(reader, reader.uint32());
    };

    /**
     * Verifies a CommodityDetailRecord message.
     * @function verify
     * @memberof CommodityDetailRecord
     * @static
     * @param {Object.<string,*>} message Plain object to verify
     * @returns {string|null} `null` if valid, otherwise the reason why it is not
     */
    CommodityDetailRecord.verify = function verify(message) {
        if (typeof message !== "object" || message === null)
            return "object expected";
        if (message.specKey != null && message.hasOwnProperty("specKey"))
            if (!$util.isString(message.specKey))
                return "specKey: string expected";
        if (message.commodityName != null && message.hasOwnProperty("commodityName"))
            if (!$util.isString(message.commodityName))
                return "commodityName: string expected";
        if (message.specName != null && message.hasOwnProperty("specName"))
            if (!$util.isString(message.specName))
                return "specName: string expected";
        if (message.cost != null && message.hasOwnProperty("cost")) {
            var error = $root.Decimal.verify(message.cost);
            if (error)
                return "cost." + error;
        }
        if (message.basePrice != null && message.hasOwnProperty("basePrice")) {
            var error = $root.Decimal.verify(message.basePrice);
            if (error)
                return "basePrice." + error;
        }
        if (message.dueTime != null && message.hasOwnProperty("dueTime"))
            if (!$util.isInteger(message.dueTime) && !(message.dueTime && $util.isInteger(message.dueTime.low) && $util.isInteger(message.dueTime.high)))
                return "dueTime: integer|Long expected";
        return null;
    };

    /**
     * Creates a CommodityDetailRecord message from a plain object. Also converts values to their respective internal types.
     * @function fromObject
     * @memberof CommodityDetailRecord
     * @static
     * @param {Object.<string,*>} object Plain object
     * @returns {CommodityDetailRecord} CommodityDetailRecord
     */
    CommodityDetailRecord.fromObject = function fromObject(object) {
        if (object instanceof $root.CommodityDetailRecord)
            return object;
        var message = new $root.CommodityDetailRecord();
        if (object.specKey != null)
            message.specKey = String(object.specKey);
        if (object.commodityName != null)
            message.commodityName = String(object.commodityName);
        if (object.specName != null)
            message.specName = String(object.specName);
        if (object.cost != null) {
            if (typeof object.cost !== "object")
                throw TypeError(".CommodityDetailRecord.cost: object expected");
            message.cost = $root.Decimal.fromObject(object.cost);
        }
        if (object.basePrice != null) {
            if (typeof object.basePrice !== "object")
                throw TypeError(".CommodityDetailRecord.basePrice: object expected");
            message.basePrice = $root.Decimal.fromObject(object.basePrice);
        }
        if (object.dueTime != null)
            if ($util.Long)
                (message.dueTime = $util.Long.fromValue(object.dueTime)).unsigned = true;
            else if (typeof object.dueTime === "string")
                message.dueTime = parseInt(object.dueTime, 10);
            else if (typeof object.dueTime === "number")
                message.dueTime = object.dueTime;
            else if (typeof object.dueTime === "object")
                message.dueTime = new $util.LongBits(object.dueTime.low >>> 0, object.dueTime.high >>> 0).toNumber(true);
        return message;
    };

    /**
     * Creates a plain object from a CommodityDetailRecord message. Also converts values to other types if specified.
     * @function toObject
     * @memberof CommodityDetailRecord
     * @static
     * @param {CommodityDetailRecord} message CommodityDetailRecord
     * @param {$protobuf.IConversionOptions} [options] Conversion options
     * @returns {Object.<string,*>} Plain object
     */
    CommodityDetailRecord.toObject = function toObject(message, options) {
        if (!options)
            options = {};
        var object = {};
        if (options.defaults) {
            object.specKey = "";
            object.commodityName = "";
            object.specName = "";
            object.cost = null;
            object.basePrice = null;
            if ($util.Long) {
                var long = new $util.Long(0, 0, true);
                object.dueTime = options.longs === String ? long.toString() : options.longs === Number ? long.toNumber() : long;
            } else
                object.dueTime = options.longs === String ? "0" : 0;
        }
        if (message.specKey != null && message.hasOwnProperty("specKey"))
            object.specKey = message.specKey;
        if (message.commodityName != null && message.hasOwnProperty("commodityName"))
            object.commodityName = message.commodityName;
        if (message.specName != null && message.hasOwnProperty("specName"))
            object.specName = message.specName;
        if (message.cost != null && message.hasOwnProperty("cost"))
            object.cost = $root.Decimal.toObject(message.cost, options);
        if (message.basePrice != null && message.hasOwnProperty("basePrice"))
            object.basePrice = $root.Decimal.toObject(message.basePrice, options);
        if (message.dueTime != null && message.hasOwnProperty("dueTime"))
            if (typeof message.dueTime === "number")
                object.dueTime = options.longs === String ? String(message.dueTime) : message.dueTime;
            else
                object.dueTime = options.longs === String ? $util.Long.prototype.toString.call(message.dueTime) : options.longs === Number ? new $util.LongBits(message.dueTime.low >>> 0, message.dueTime.high >>> 0).toNumber(true) : message.dueTime;
        return object;
    };

    /**
     * Converts this CommodityDetailRecord to JSON.
     * @function toJSON
     * @memberof CommodityDetailRecord
     * @instance
     * @returns {Object.<string,*>} JSON object
     */
    CommodityDetailRecord.prototype.toJSON = function toJSON() {
        return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
    };

    /**
     * Gets the default type url for CommodityDetailRecord
     * @function getTypeUrl
     * @memberof CommodityDetailRecord
     * @static
     * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
     * @returns {string} The default type url
     */
    CommodityDetailRecord.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
        if (typeUrlPrefix === undefined) {
            typeUrlPrefix = "type.googleapis.com";
        }
        return typeUrlPrefix + "/CommodityDetailRecord";
    };

    return CommodityDetailRecord;
})();

$root.CommodityDetailRecordResponse = (function() {

    /**
     * Properties of a CommodityDetailRecordResponse.
     * @exports ICommodityDetailRecordResponse
     * @interface ICommodityDetailRecordResponse
     * @property {boolean|null} [more] CommodityDetailRecordResponse more
     * @property {Array.<ICommodityDetailRecord>|null} [records] CommodityDetailRecordResponse records
     */

    /**
     * Constructs a new CommodityDetailRecordResponse.
     * @exports CommodityDetailRecordResponse
     * @classdesc Represents a CommodityDetailRecordResponse.
     * @implements ICommodityDetailRecordResponse
     * @constructor
     * @param {ICommodityDetailRecordResponse=} [properties] Properties to set
     */
    function CommodityDetailRecordResponse(properties) {
        this.records = [];
        if (properties)
            for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                if (properties[keys[i]] != null)
                    this[keys[i]] = properties[keys[i]];
    }

    /**
     * CommodityDetailRecordResponse more.
     * @member {boolean} more
     * @memberof CommodityDetailRecordResponse
     * @instance
     */
    CommodityDetailRecordResponse.prototype.more = false;

    /**
     * CommodityDetailRecordResponse records.
     * @member {Array.<ICommodityDetailRecord>} records
     * @memberof CommodityDetailRecordResponse
     * @instance
     */
    CommodityDetailRecordResponse.prototype.records = $util.emptyArray;

    /**
     * Creates a new CommodityDetailRecordResponse instance using the specified properties.
     * @function create
     * @memberof CommodityDetailRecordResponse
     * @static
     * @param {ICommodityDetailRecordResponse=} [properties] Properties to set
     * @returns {CommodityDetailRecordResponse} CommodityDetailRecordResponse instance
     */
    CommodityDetailRecordResponse.create = function create(properties) {
        return new CommodityDetailRecordResponse(properties);
    };

    /**
     * Encodes the specified CommodityDetailRecordResponse message. Does not implicitly {@link CommodityDetailRecordResponse.verify|verify} messages.
     * @function encode
     * @memberof CommodityDetailRecordResponse
     * @static
     * @param {ICommodityDetailRecordResponse} message CommodityDetailRecordResponse message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    CommodityDetailRecordResponse.encode = function encode(message, writer) {
        if (!writer)
            writer = $Writer.create();
        if (message.more != null && Object.hasOwnProperty.call(message, "more"))
            writer.uint32(/* id 1, wireType 0 =*/8).bool(message.more);
        if (message.records != null && message.records.length)
            for (var i = 0; i < message.records.length; ++i)
                $root.CommodityDetailRecord.encode(message.records[i], writer.uint32(/* id 2, wireType 2 =*/18).fork()).ldelim();
        return writer;
    };

    /**
     * Encodes the specified CommodityDetailRecordResponse message, length delimited. Does not implicitly {@link CommodityDetailRecordResponse.verify|verify} messages.
     * @function encodeDelimited
     * @memberof CommodityDetailRecordResponse
     * @static
     * @param {ICommodityDetailRecordResponse} message CommodityDetailRecordResponse message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    CommodityDetailRecordResponse.encodeDelimited = function encodeDelimited(message, writer) {
        return this.encode(message, writer).ldelim();
    };

    /**
     * Decodes a CommodityDetailRecordResponse message from the specified reader or buffer.
     * @function decode
     * @memberof CommodityDetailRecordResponse
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @param {number} [length] Message length if known beforehand
     * @returns {CommodityDetailRecordResponse} CommodityDetailRecordResponse
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    CommodityDetailRecordResponse.decode = function decode(reader, length, error) {
        if (!(reader instanceof $Reader))
            reader = $Reader.create(reader);
        var end = length === undefined ? reader.len : reader.pos + length, message = new $root.CommodityDetailRecordResponse();
        while (reader.pos < end) {
            var tag = reader.uint32();
            if (tag === error)
                break;
            switch (tag >>> 3) {
            case 1: {
                    message.more = reader.bool();
                    break;
                }
            case 2: {
                    if (!(message.records && message.records.length))
                        message.records = [];
                    message.records.push($root.CommodityDetailRecord.decode(reader, reader.uint32()));
                    break;
                }
            default:
                reader.skipType(tag & 7);
                break;
            }
        }
        return message;
    };

    /**
     * Decodes a CommodityDetailRecordResponse message from the specified reader or buffer, length delimited.
     * @function decodeDelimited
     * @memberof CommodityDetailRecordResponse
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @returns {CommodityDetailRecordResponse} CommodityDetailRecordResponse
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    CommodityDetailRecordResponse.decodeDelimited = function decodeDelimited(reader) {
        if (!(reader instanceof $Reader))
            reader = new $Reader(reader);
        return this.decode(reader, reader.uint32());
    };

    /**
     * Verifies a CommodityDetailRecordResponse message.
     * @function verify
     * @memberof CommodityDetailRecordResponse
     * @static
     * @param {Object.<string,*>} message Plain object to verify
     * @returns {string|null} `null` if valid, otherwise the reason why it is not
     */
    CommodityDetailRecordResponse.verify = function verify(message) {
        if (typeof message !== "object" || message === null)
            return "object expected";
        if (message.more != null && message.hasOwnProperty("more"))
            if (typeof message.more !== "boolean")
                return "more: boolean expected";
        if (message.records != null && message.hasOwnProperty("records")) {
            if (!Array.isArray(message.records))
                return "records: array expected";
            for (var i = 0; i < message.records.length; ++i) {
                var error = $root.CommodityDetailRecord.verify(message.records[i]);
                if (error)
                    return "records." + error;
            }
        }
        return null;
    };

    /**
     * Creates a CommodityDetailRecordResponse message from a plain object. Also converts values to their respective internal types.
     * @function fromObject
     * @memberof CommodityDetailRecordResponse
     * @static
     * @param {Object.<string,*>} object Plain object
     * @returns {CommodityDetailRecordResponse} CommodityDetailRecordResponse
     */
    CommodityDetailRecordResponse.fromObject = function fromObject(object) {
        if (object instanceof $root.CommodityDetailRecordResponse)
            return object;
        var message = new $root.CommodityDetailRecordResponse();
        if (object.more != null)
            message.more = Boolean(object.more);
        if (object.records) {
            if (!Array.isArray(object.records))
                throw TypeError(".CommodityDetailRecordResponse.records: array expected");
            message.records = [];
            for (var i = 0; i < object.records.length; ++i) {
                if (typeof object.records[i] !== "object")
                    throw TypeError(".CommodityDetailRecordResponse.records: object expected");
                message.records[i] = $root.CommodityDetailRecord.fromObject(object.records[i]);
            }
        }
        return message;
    };

    /**
     * Creates a plain object from a CommodityDetailRecordResponse message. Also converts values to other types if specified.
     * @function toObject
     * @memberof CommodityDetailRecordResponse
     * @static
     * @param {CommodityDetailRecordResponse} message CommodityDetailRecordResponse
     * @param {$protobuf.IConversionOptions} [options] Conversion options
     * @returns {Object.<string,*>} Plain object
     */
    CommodityDetailRecordResponse.toObject = function toObject(message, options) {
        if (!options)
            options = {};
        var object = {};
        if (options.arrays || options.defaults)
            object.records = [];
        if (options.defaults)
            object.more = false;
        if (message.more != null && message.hasOwnProperty("more"))
            object.more = message.more;
        if (message.records && message.records.length) {
            object.records = [];
            for (var j = 0; j < message.records.length; ++j)
                object.records[j] = $root.CommodityDetailRecord.toObject(message.records[j], options);
        }
        return object;
    };

    /**
     * Converts this CommodityDetailRecordResponse to JSON.
     * @function toJSON
     * @memberof CommodityDetailRecordResponse
     * @instance
     * @returns {Object.<string,*>} JSON object
     */
    CommodityDetailRecordResponse.prototype.toJSON = function toJSON() {
        return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
    };

    /**
     * Gets the default type url for CommodityDetailRecordResponse
     * @function getTypeUrl
     * @memberof CommodityDetailRecordResponse
     * @static
     * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
     * @returns {string} The default type url
     */
    CommodityDetailRecordResponse.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
        if (typeUrlPrefix === undefined) {
            typeUrlPrefix = "type.googleapis.com";
        }
        return typeUrlPrefix + "/CommodityDetailRecordResponse";
    };

    return CommodityDetailRecordResponse;
})();

$root.ResourceUploadRequest = (function() {

    /**
     * Properties of a ResourceUploadRequest.
     * @exports IResourceUploadRequest
     * @interface IResourceUploadRequest
     * @property {string|null} [extension] ResourceUploadRequest extension
     * @property {string|null} [resourceKey] ResourceUploadRequest resourceKey
     * @property {Uint8Array|null} [resource] ResourceUploadRequest resource
     */

    /**
     * Constructs a new ResourceUploadRequest.
     * @exports ResourceUploadRequest
     * @classdesc Represents a ResourceUploadRequest.
     * @implements IResourceUploadRequest
     * @constructor
     * @param {IResourceUploadRequest=} [properties] Properties to set
     */
    function ResourceUploadRequest(properties) {
        if (properties)
            for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                if (properties[keys[i]] != null)
                    this[keys[i]] = properties[keys[i]];
    }

    /**
     * ResourceUploadRequest extension.
     * @member {string} extension
     * @memberof ResourceUploadRequest
     * @instance
     */
    ResourceUploadRequest.prototype.extension = "";

    /**
     * ResourceUploadRequest resourceKey.
     * @member {string} resourceKey
     * @memberof ResourceUploadRequest
     * @instance
     */
    ResourceUploadRequest.prototype.resourceKey = "";

    /**
     * ResourceUploadRequest resource.
     * @member {Uint8Array} resource
     * @memberof ResourceUploadRequest
     * @instance
     */
    ResourceUploadRequest.prototype.resource = $util.newBuffer([]);

    /**
     * Creates a new ResourceUploadRequest instance using the specified properties.
     * @function create
     * @memberof ResourceUploadRequest
     * @static
     * @param {IResourceUploadRequest=} [properties] Properties to set
     * @returns {ResourceUploadRequest} ResourceUploadRequest instance
     */
    ResourceUploadRequest.create = function create(properties) {
        return new ResourceUploadRequest(properties);
    };

    /**
     * Encodes the specified ResourceUploadRequest message. Does not implicitly {@link ResourceUploadRequest.verify|verify} messages.
     * @function encode
     * @memberof ResourceUploadRequest
     * @static
     * @param {IResourceUploadRequest} message ResourceUploadRequest message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    ResourceUploadRequest.encode = function encode(message, writer) {
        if (!writer)
            writer = $Writer.create();
        if (message.extension != null && Object.hasOwnProperty.call(message, "extension"))
            writer.uint32(/* id 1, wireType 2 =*/10).string(message.extension);
        if (message.resourceKey != null && Object.hasOwnProperty.call(message, "resourceKey"))
            writer.uint32(/* id 2, wireType 2 =*/18).string(message.resourceKey);
        if (message.resource != null && Object.hasOwnProperty.call(message, "resource"))
            writer.uint32(/* id 3, wireType 2 =*/26).bytes(message.resource);
        return writer;
    };

    /**
     * Encodes the specified ResourceUploadRequest message, length delimited. Does not implicitly {@link ResourceUploadRequest.verify|verify} messages.
     * @function encodeDelimited
     * @memberof ResourceUploadRequest
     * @static
     * @param {IResourceUploadRequest} message ResourceUploadRequest message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    ResourceUploadRequest.encodeDelimited = function encodeDelimited(message, writer) {
        return this.encode(message, writer).ldelim();
    };

    /**
     * Decodes a ResourceUploadRequest message from the specified reader or buffer.
     * @function decode
     * @memberof ResourceUploadRequest
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @param {number} [length] Message length if known beforehand
     * @returns {ResourceUploadRequest} ResourceUploadRequest
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    ResourceUploadRequest.decode = function decode(reader, length, error) {
        if (!(reader instanceof $Reader))
            reader = $Reader.create(reader);
        var end = length === undefined ? reader.len : reader.pos + length, message = new $root.ResourceUploadRequest();
        while (reader.pos < end) {
            var tag = reader.uint32();
            if (tag === error)
                break;
            switch (tag >>> 3) {
            case 1: {
                    message.extension = reader.string();
                    break;
                }
            case 2: {
                    message.resourceKey = reader.string();
                    break;
                }
            case 3: {
                    message.resource = reader.bytes();
                    break;
                }
            default:
                reader.skipType(tag & 7);
                break;
            }
        }
        return message;
    };

    /**
     * Decodes a ResourceUploadRequest message from the specified reader or buffer, length delimited.
     * @function decodeDelimited
     * @memberof ResourceUploadRequest
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @returns {ResourceUploadRequest} ResourceUploadRequest
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    ResourceUploadRequest.decodeDelimited = function decodeDelimited(reader) {
        if (!(reader instanceof $Reader))
            reader = new $Reader(reader);
        return this.decode(reader, reader.uint32());
    };

    /**
     * Verifies a ResourceUploadRequest message.
     * @function verify
     * @memberof ResourceUploadRequest
     * @static
     * @param {Object.<string,*>} message Plain object to verify
     * @returns {string|null} `null` if valid, otherwise the reason why it is not
     */
    ResourceUploadRequest.verify = function verify(message) {
        if (typeof message !== "object" || message === null)
            return "object expected";
        if (message.extension != null && message.hasOwnProperty("extension"))
            if (!$util.isString(message.extension))
                return "extension: string expected";
        if (message.resourceKey != null && message.hasOwnProperty("resourceKey"))
            if (!$util.isString(message.resourceKey))
                return "resourceKey: string expected";
        if (message.resource != null && message.hasOwnProperty("resource"))
            if (!(message.resource && typeof message.resource.length === "number" || $util.isString(message.resource)))
                return "resource: buffer expected";
        return null;
    };

    /**
     * Creates a ResourceUploadRequest message from a plain object. Also converts values to their respective internal types.
     * @function fromObject
     * @memberof ResourceUploadRequest
     * @static
     * @param {Object.<string,*>} object Plain object
     * @returns {ResourceUploadRequest} ResourceUploadRequest
     */
    ResourceUploadRequest.fromObject = function fromObject(object) {
        if (object instanceof $root.ResourceUploadRequest)
            return object;
        var message = new $root.ResourceUploadRequest();
        if (object.extension != null)
            message.extension = String(object.extension);
        if (object.resourceKey != null)
            message.resourceKey = String(object.resourceKey);
        if (object.resource != null)
            if (typeof object.resource === "string")
                $util.base64.decode(object.resource, message.resource = $util.newBuffer($util.base64.length(object.resource)), 0);
            else if (object.resource.length >= 0)
                message.resource = object.resource;
        return message;
    };

    /**
     * Creates a plain object from a ResourceUploadRequest message. Also converts values to other types if specified.
     * @function toObject
     * @memberof ResourceUploadRequest
     * @static
     * @param {ResourceUploadRequest} message ResourceUploadRequest
     * @param {$protobuf.IConversionOptions} [options] Conversion options
     * @returns {Object.<string,*>} Plain object
     */
    ResourceUploadRequest.toObject = function toObject(message, options) {
        if (!options)
            options = {};
        var object = {};
        if (options.defaults) {
            object.extension = "";
            object.resourceKey = "";
            if (options.bytes === String)
                object.resource = "";
            else {
                object.resource = [];
                if (options.bytes !== Array)
                    object.resource = $util.newBuffer(object.resource);
            }
        }
        if (message.extension != null && message.hasOwnProperty("extension"))
            object.extension = message.extension;
        if (message.resourceKey != null && message.hasOwnProperty("resourceKey"))
            object.resourceKey = message.resourceKey;
        if (message.resource != null && message.hasOwnProperty("resource"))
            object.resource = options.bytes === String ? $util.base64.encode(message.resource, 0, message.resource.length) : options.bytes === Array ? Array.prototype.slice.call(message.resource) : message.resource;
        return object;
    };

    /**
     * Converts this ResourceUploadRequest to JSON.
     * @function toJSON
     * @memberof ResourceUploadRequest
     * @instance
     * @returns {Object.<string,*>} JSON object
     */
    ResourceUploadRequest.prototype.toJSON = function toJSON() {
        return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
    };

    /**
     * Gets the default type url for ResourceUploadRequest
     * @function getTypeUrl
     * @memberof ResourceUploadRequest
     * @static
     * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
     * @returns {string} The default type url
     */
    ResourceUploadRequest.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
        if (typeUrlPrefix === undefined) {
            typeUrlPrefix = "type.googleapis.com";
        }
        return typeUrlPrefix + "/ResourceUploadRequest";
    };

    return ResourceUploadRequest;
})();

$root.ShoppingCartItemInfo = (function() {

    /**
     * Properties of a ShoppingCartItemInfo.
     * @exports IShoppingCartItemInfo
     * @interface IShoppingCartItemInfo
     * @property {string|null} [entryKey] ShoppingCartItemInfo entryKey
     * @property {string|null} [specName] ShoppingCartItemInfo specName
     * @property {number|null} [amount] ShoppingCartItemInfo amount
     * @property {IDecimal|null} [basePrice] ShoppingCartItemInfo basePrice
     * @property {boolean|null} [hasPromotion] ShoppingCartItemInfo hasPromotion
     * @property {IDecimal|null} [discount] ShoppingCartItemInfo discount
     */

    /**
     * Constructs a new ShoppingCartItemInfo.
     * @exports ShoppingCartItemInfo
     * @classdesc referencing to an entry in the shopping cart
     * @implements IShoppingCartItemInfo
     * @constructor
     * @param {IShoppingCartItemInfo=} [properties] Properties to set
     */
    function ShoppingCartItemInfo(properties) {
        if (properties)
            for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                if (properties[keys[i]] != null)
                    this[keys[i]] = properties[keys[i]];
    }

    /**
     * ShoppingCartItemInfo entryKey.
     * @member {string} entryKey
     * @memberof ShoppingCartItemInfo
     * @instance
     */
    ShoppingCartItemInfo.prototype.entryKey = "";

    /**
     * ShoppingCartItemInfo specName.
     * @member {string} specName
     * @memberof ShoppingCartItemInfo
     * @instance
     */
    ShoppingCartItemInfo.prototype.specName = "";

    /**
     * ShoppingCartItemInfo amount.
     * @member {number} amount
     * @memberof ShoppingCartItemInfo
     * @instance
     */
    ShoppingCartItemInfo.prototype.amount = 0;

    /**
     * ShoppingCartItemInfo basePrice.
     * @member {IDecimal|null|undefined} basePrice
     * @memberof ShoppingCartItemInfo
     * @instance
     */
    ShoppingCartItemInfo.prototype.basePrice = null;

    /**
     * ShoppingCartItemInfo hasPromotion.
     * @member {boolean} hasPromotion
     * @memberof ShoppingCartItemInfo
     * @instance
     */
    ShoppingCartItemInfo.prototype.hasPromotion = false;

    /**
     * ShoppingCartItemInfo discount.
     * @member {IDecimal|null|undefined} discount
     * @memberof ShoppingCartItemInfo
     * @instance
     */
    ShoppingCartItemInfo.prototype.discount = null;

    /**
     * Creates a new ShoppingCartItemInfo instance using the specified properties.
     * @function create
     * @memberof ShoppingCartItemInfo
     * @static
     * @param {IShoppingCartItemInfo=} [properties] Properties to set
     * @returns {ShoppingCartItemInfo} ShoppingCartItemInfo instance
     */
    ShoppingCartItemInfo.create = function create(properties) {
        return new ShoppingCartItemInfo(properties);
    };

    /**
     * Encodes the specified ShoppingCartItemInfo message. Does not implicitly {@link ShoppingCartItemInfo.verify|verify} messages.
     * @function encode
     * @memberof ShoppingCartItemInfo
     * @static
     * @param {IShoppingCartItemInfo} message ShoppingCartItemInfo message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    ShoppingCartItemInfo.encode = function encode(message, writer) {
        if (!writer)
            writer = $Writer.create();
        if (message.entryKey != null && Object.hasOwnProperty.call(message, "entryKey"))
            writer.uint32(/* id 1, wireType 2 =*/10).string(message.entryKey);
        if (message.specName != null && Object.hasOwnProperty.call(message, "specName"))
            writer.uint32(/* id 2, wireType 2 =*/18).string(message.specName);
        if (message.amount != null && Object.hasOwnProperty.call(message, "amount"))
            writer.uint32(/* id 3, wireType 0 =*/24).uint32(message.amount);
        if (message.hasPromotion != null && Object.hasOwnProperty.call(message, "hasPromotion"))
            writer.uint32(/* id 4, wireType 0 =*/32).bool(message.hasPromotion);
        if (message.basePrice != null && Object.hasOwnProperty.call(message, "basePrice"))
            $root.Decimal.encode(message.basePrice, writer.uint32(/* id 5, wireType 2 =*/42).fork()).ldelim();
        if (message.discount != null && Object.hasOwnProperty.call(message, "discount"))
            $root.Decimal.encode(message.discount, writer.uint32(/* id 6, wireType 2 =*/50).fork()).ldelim();
        return writer;
    };

    /**
     * Encodes the specified ShoppingCartItemInfo message, length delimited. Does not implicitly {@link ShoppingCartItemInfo.verify|verify} messages.
     * @function encodeDelimited
     * @memberof ShoppingCartItemInfo
     * @static
     * @param {IShoppingCartItemInfo} message ShoppingCartItemInfo message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    ShoppingCartItemInfo.encodeDelimited = function encodeDelimited(message, writer) {
        return this.encode(message, writer).ldelim();
    };

    /**
     * Decodes a ShoppingCartItemInfo message from the specified reader or buffer.
     * @function decode
     * @memberof ShoppingCartItemInfo
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @param {number} [length] Message length if known beforehand
     * @returns {ShoppingCartItemInfo} ShoppingCartItemInfo
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    ShoppingCartItemInfo.decode = function decode(reader, length, error) {
        if (!(reader instanceof $Reader))
            reader = $Reader.create(reader);
        var end = length === undefined ? reader.len : reader.pos + length, message = new $root.ShoppingCartItemInfo();
        while (reader.pos < end) {
            var tag = reader.uint32();
            if (tag === error)
                break;
            switch (tag >>> 3) {
            case 1: {
                    message.entryKey = reader.string();
                    break;
                }
            case 2: {
                    message.specName = reader.string();
                    break;
                }
            case 3: {
                    message.amount = reader.uint32();
                    break;
                }
            case 5: {
                    message.basePrice = $root.Decimal.decode(reader, reader.uint32());
                    break;
                }
            case 4: {
                    message.hasPromotion = reader.bool();
                    break;
                }
            case 6: {
                    message.discount = $root.Decimal.decode(reader, reader.uint32());
                    break;
                }
            default:
                reader.skipType(tag & 7);
                break;
            }
        }
        return message;
    };

    /**
     * Decodes a ShoppingCartItemInfo message from the specified reader or buffer, length delimited.
     * @function decodeDelimited
     * @memberof ShoppingCartItemInfo
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @returns {ShoppingCartItemInfo} ShoppingCartItemInfo
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    ShoppingCartItemInfo.decodeDelimited = function decodeDelimited(reader) {
        if (!(reader instanceof $Reader))
            reader = new $Reader(reader);
        return this.decode(reader, reader.uint32());
    };

    /**
     * Verifies a ShoppingCartItemInfo message.
     * @function verify
     * @memberof ShoppingCartItemInfo
     * @static
     * @param {Object.<string,*>} message Plain object to verify
     * @returns {string|null} `null` if valid, otherwise the reason why it is not
     */
    ShoppingCartItemInfo.verify = function verify(message) {
        if (typeof message !== "object" || message === null)
            return "object expected";
        if (message.entryKey != null && message.hasOwnProperty("entryKey"))
            if (!$util.isString(message.entryKey))
                return "entryKey: string expected";
        if (message.specName != null && message.hasOwnProperty("specName"))
            if (!$util.isString(message.specName))
                return "specName: string expected";
        if (message.amount != null && message.hasOwnProperty("amount"))
            if (!$util.isInteger(message.amount))
                return "amount: integer expected";
        if (message.basePrice != null && message.hasOwnProperty("basePrice")) {
            var error = $root.Decimal.verify(message.basePrice);
            if (error)
                return "basePrice." + error;
        }
        if (message.hasPromotion != null && message.hasOwnProperty("hasPromotion"))
            if (typeof message.hasPromotion !== "boolean")
                return "hasPromotion: boolean expected";
        if (message.discount != null && message.hasOwnProperty("discount")) {
            var error = $root.Decimal.verify(message.discount);
            if (error)
                return "discount." + error;
        }
        return null;
    };

    /**
     * Creates a ShoppingCartItemInfo message from a plain object. Also converts values to their respective internal types.
     * @function fromObject
     * @memberof ShoppingCartItemInfo
     * @static
     * @param {Object.<string,*>} object Plain object
     * @returns {ShoppingCartItemInfo} ShoppingCartItemInfo
     */
    ShoppingCartItemInfo.fromObject = function fromObject(object) {
        if (object instanceof $root.ShoppingCartItemInfo)
            return object;
        var message = new $root.ShoppingCartItemInfo();
        if (object.entryKey != null)
            message.entryKey = String(object.entryKey);
        if (object.specName != null)
            message.specName = String(object.specName);
        if (object.amount != null)
            message.amount = object.amount >>> 0;
        if (object.basePrice != null) {
            if (typeof object.basePrice !== "object")
                throw TypeError(".ShoppingCartItemInfo.basePrice: object expected");
            message.basePrice = $root.Decimal.fromObject(object.basePrice);
        }
        if (object.hasPromotion != null)
            message.hasPromotion = Boolean(object.hasPromotion);
        if (object.discount != null) {
            if (typeof object.discount !== "object")
                throw TypeError(".ShoppingCartItemInfo.discount: object expected");
            message.discount = $root.Decimal.fromObject(object.discount);
        }
        return message;
    };

    /**
     * Creates a plain object from a ShoppingCartItemInfo message. Also converts values to other types if specified.
     * @function toObject
     * @memberof ShoppingCartItemInfo
     * @static
     * @param {ShoppingCartItemInfo} message ShoppingCartItemInfo
     * @param {$protobuf.IConversionOptions} [options] Conversion options
     * @returns {Object.<string,*>} Plain object
     */
    ShoppingCartItemInfo.toObject = function toObject(message, options) {
        if (!options)
            options = {};
        var object = {};
        if (options.defaults) {
            object.entryKey = "";
            object.specName = "";
            object.amount = 0;
            object.hasPromotion = false;
            object.basePrice = null;
            object.discount = null;
        }
        if (message.entryKey != null && message.hasOwnProperty("entryKey"))
            object.entryKey = message.entryKey;
        if (message.specName != null && message.hasOwnProperty("specName"))
            object.specName = message.specName;
        if (message.amount != null && message.hasOwnProperty("amount"))
            object.amount = message.amount;
        if (message.hasPromotion != null && message.hasOwnProperty("hasPromotion"))
            object.hasPromotion = message.hasPromotion;
        if (message.basePrice != null && message.hasOwnProperty("basePrice"))
            object.basePrice = $root.Decimal.toObject(message.basePrice, options);
        if (message.discount != null && message.hasOwnProperty("discount"))
            object.discount = $root.Decimal.toObject(message.discount, options);
        return object;
    };

    /**
     * Converts this ShoppingCartItemInfo to JSON.
     * @function toJSON
     * @memberof ShoppingCartItemInfo
     * @instance
     * @returns {Object.<string,*>} JSON object
     */
    ShoppingCartItemInfo.prototype.toJSON = function toJSON() {
        return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
    };

    /**
     * Gets the default type url for ShoppingCartItemInfo
     * @function getTypeUrl
     * @memberof ShoppingCartItemInfo
     * @static
     * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
     * @returns {string} The default type url
     */
    ShoppingCartItemInfo.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
        if (typeUrlPrefix === undefined) {
            typeUrlPrefix = "type.googleapis.com";
        }
        return typeUrlPrefix + "/ShoppingCartItemInfo";
    };

    return ShoppingCartItemInfo;
})();

$root.ShoppingCartItemResponse = (function() {

    /**
     * Properties of a ShoppingCartItemResponse.
     * @exports IShoppingCartItemResponse
     * @interface IShoppingCartItemResponse
     * @property {Array.<IShoppingCartItemInfo>|null} [items] ShoppingCartItemResponse items
     */

    /**
     * Constructs a new ShoppingCartItemResponse.
     * @exports ShoppingCartItemResponse
     * @classdesc Represents a ShoppingCartItemResponse.
     * @implements IShoppingCartItemResponse
     * @constructor
     * @param {IShoppingCartItemResponse=} [properties] Properties to set
     */
    function ShoppingCartItemResponse(properties) {
        this.items = [];
        if (properties)
            for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                if (properties[keys[i]] != null)
                    this[keys[i]] = properties[keys[i]];
    }

    /**
     * ShoppingCartItemResponse items.
     * @member {Array.<IShoppingCartItemInfo>} items
     * @memberof ShoppingCartItemResponse
     * @instance
     */
    ShoppingCartItemResponse.prototype.items = $util.emptyArray;

    /**
     * Creates a new ShoppingCartItemResponse instance using the specified properties.
     * @function create
     * @memberof ShoppingCartItemResponse
     * @static
     * @param {IShoppingCartItemResponse=} [properties] Properties to set
     * @returns {ShoppingCartItemResponse} ShoppingCartItemResponse instance
     */
    ShoppingCartItemResponse.create = function create(properties) {
        return new ShoppingCartItemResponse(properties);
    };

    /**
     * Encodes the specified ShoppingCartItemResponse message. Does not implicitly {@link ShoppingCartItemResponse.verify|verify} messages.
     * @function encode
     * @memberof ShoppingCartItemResponse
     * @static
     * @param {IShoppingCartItemResponse} message ShoppingCartItemResponse message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    ShoppingCartItemResponse.encode = function encode(message, writer) {
        if (!writer)
            writer = $Writer.create();
        if (message.items != null && message.items.length)
            for (var i = 0; i < message.items.length; ++i)
                $root.ShoppingCartItemInfo.encode(message.items[i], writer.uint32(/* id 1, wireType 2 =*/10).fork()).ldelim();
        return writer;
    };

    /**
     * Encodes the specified ShoppingCartItemResponse message, length delimited. Does not implicitly {@link ShoppingCartItemResponse.verify|verify} messages.
     * @function encodeDelimited
     * @memberof ShoppingCartItemResponse
     * @static
     * @param {IShoppingCartItemResponse} message ShoppingCartItemResponse message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    ShoppingCartItemResponse.encodeDelimited = function encodeDelimited(message, writer) {
        return this.encode(message, writer).ldelim();
    };

    /**
     * Decodes a ShoppingCartItemResponse message from the specified reader or buffer.
     * @function decode
     * @memberof ShoppingCartItemResponse
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @param {number} [length] Message length if known beforehand
     * @returns {ShoppingCartItemResponse} ShoppingCartItemResponse
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    ShoppingCartItemResponse.decode = function decode(reader, length, error) {
        if (!(reader instanceof $Reader))
            reader = $Reader.create(reader);
        var end = length === undefined ? reader.len : reader.pos + length, message = new $root.ShoppingCartItemResponse();
        while (reader.pos < end) {
            var tag = reader.uint32();
            if (tag === error)
                break;
            switch (tag >>> 3) {
            case 1: {
                    if (!(message.items && message.items.length))
                        message.items = [];
                    message.items.push($root.ShoppingCartItemInfo.decode(reader, reader.uint32()));
                    break;
                }
            default:
                reader.skipType(tag & 7);
                break;
            }
        }
        return message;
    };

    /**
     * Decodes a ShoppingCartItemResponse message from the specified reader or buffer, length delimited.
     * @function decodeDelimited
     * @memberof ShoppingCartItemResponse
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @returns {ShoppingCartItemResponse} ShoppingCartItemResponse
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    ShoppingCartItemResponse.decodeDelimited = function decodeDelimited(reader) {
        if (!(reader instanceof $Reader))
            reader = new $Reader(reader);
        return this.decode(reader, reader.uint32());
    };

    /**
     * Verifies a ShoppingCartItemResponse message.
     * @function verify
     * @memberof ShoppingCartItemResponse
     * @static
     * @param {Object.<string,*>} message Plain object to verify
     * @returns {string|null} `null` if valid, otherwise the reason why it is not
     */
    ShoppingCartItemResponse.verify = function verify(message) {
        if (typeof message !== "object" || message === null)
            return "object expected";
        if (message.items != null && message.hasOwnProperty("items")) {
            if (!Array.isArray(message.items))
                return "items: array expected";
            for (var i = 0; i < message.items.length; ++i) {
                var error = $root.ShoppingCartItemInfo.verify(message.items[i]);
                if (error)
                    return "items." + error;
            }
        }
        return null;
    };

    /**
     * Creates a ShoppingCartItemResponse message from a plain object. Also converts values to their respective internal types.
     * @function fromObject
     * @memberof ShoppingCartItemResponse
     * @static
     * @param {Object.<string,*>} object Plain object
     * @returns {ShoppingCartItemResponse} ShoppingCartItemResponse
     */
    ShoppingCartItemResponse.fromObject = function fromObject(object) {
        if (object instanceof $root.ShoppingCartItemResponse)
            return object;
        var message = new $root.ShoppingCartItemResponse();
        if (object.items) {
            if (!Array.isArray(object.items))
                throw TypeError(".ShoppingCartItemResponse.items: array expected");
            message.items = [];
            for (var i = 0; i < object.items.length; ++i) {
                if (typeof object.items[i] !== "object")
                    throw TypeError(".ShoppingCartItemResponse.items: object expected");
                message.items[i] = $root.ShoppingCartItemInfo.fromObject(object.items[i]);
            }
        }
        return message;
    };

    /**
     * Creates a plain object from a ShoppingCartItemResponse message. Also converts values to other types if specified.
     * @function toObject
     * @memberof ShoppingCartItemResponse
     * @static
     * @param {ShoppingCartItemResponse} message ShoppingCartItemResponse
     * @param {$protobuf.IConversionOptions} [options] Conversion options
     * @returns {Object.<string,*>} Plain object
     */
    ShoppingCartItemResponse.toObject = function toObject(message, options) {
        if (!options)
            options = {};
        var object = {};
        if (options.arrays || options.defaults)
            object.items = [];
        if (message.items && message.items.length) {
            object.items = [];
            for (var j = 0; j < message.items.length; ++j)
                object.items[j] = $root.ShoppingCartItemInfo.toObject(message.items[j], options);
        }
        return object;
    };

    /**
     * Converts this ShoppingCartItemResponse to JSON.
     * @function toJSON
     * @memberof ShoppingCartItemResponse
     * @instance
     * @returns {Object.<string,*>} JSON object
     */
    ShoppingCartItemResponse.prototype.toJSON = function toJSON() {
        return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
    };

    /**
     * Gets the default type url for ShoppingCartItemResponse
     * @function getTypeUrl
     * @memberof ShoppingCartItemResponse
     * @static
     * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
     * @returns {string} The default type url
     */
    ShoppingCartItemResponse.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
        if (typeUrlPrefix === undefined) {
            typeUrlPrefix = "type.googleapis.com";
        }
        return typeUrlPrefix + "/ShoppingCartItemResponse";
    };

    return ShoppingCartItemResponse;
})();

$root.OrderRequest = (function() {

    /**
     * Properties of an OrderRequest.
     * @exports IOrderRequest
     * @interface IOrderRequest
     * @property {string|null} [credential] OrderRequest credential
     * @property {Array.<string>|null} [entries] OrderRequest entries
     * @property {string|null} [addressKey] OrderRequest addressKey
     * @property {Array.<string>|null} [coupons] OrderRequest coupons
     */

    /**
     * Constructs a new OrderRequest.
     * @exports OrderRequest
     * @classdesc request to generate the shopping cart entry
     * @implements IOrderRequest
     * @constructor
     * @param {IOrderRequest=} [properties] Properties to set
     */
    function OrderRequest(properties) {
        this.entries = [];
        this.coupons = [];
        if (properties)
            for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                if (properties[keys[i]] != null)
                    this[keys[i]] = properties[keys[i]];
    }

    /**
     * OrderRequest credential.
     * @member {string} credential
     * @memberof OrderRequest
     * @instance
     */
    OrderRequest.prototype.credential = "";

    /**
     * OrderRequest entries.
     * @member {Array.<string>} entries
     * @memberof OrderRequest
     * @instance
     */
    OrderRequest.prototype.entries = $util.emptyArray;

    /**
     * OrderRequest addressKey.
     * @member {string} addressKey
     * @memberof OrderRequest
     * @instance
     */
    OrderRequest.prototype.addressKey = "";

    /**
     * OrderRequest coupons.
     * @member {Array.<string>} coupons
     * @memberof OrderRequest
     * @instance
     */
    OrderRequest.prototype.coupons = $util.emptyArray;

    /**
     * Creates a new OrderRequest instance using the specified properties.
     * @function create
     * @memberof OrderRequest
     * @static
     * @param {IOrderRequest=} [properties] Properties to set
     * @returns {OrderRequest} OrderRequest instance
     */
    OrderRequest.create = function create(properties) {
        return new OrderRequest(properties);
    };

    /**
     * Encodes the specified OrderRequest message. Does not implicitly {@link OrderRequest.verify|verify} messages.
     * @function encode
     * @memberof OrderRequest
     * @static
     * @param {IOrderRequest} message OrderRequest message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    OrderRequest.encode = function encode(message, writer) {
        if (!writer)
            writer = $Writer.create();
        if (message.credential != null && Object.hasOwnProperty.call(message, "credential"))
            writer.uint32(/* id 1, wireType 2 =*/10).string(message.credential);
        if (message.entries != null && message.entries.length)
            for (var i = 0; i < message.entries.length; ++i)
                writer.uint32(/* id 2, wireType 2 =*/18).string(message.entries[i]);
        if (message.addressKey != null && Object.hasOwnProperty.call(message, "addressKey"))
            writer.uint32(/* id 3, wireType 2 =*/26).string(message.addressKey);
        if (message.coupons != null && message.coupons.length)
            for (var i = 0; i < message.coupons.length; ++i)
                writer.uint32(/* id 4, wireType 2 =*/34).string(message.coupons[i]);
        return writer;
    };

    /**
     * Encodes the specified OrderRequest message, length delimited. Does not implicitly {@link OrderRequest.verify|verify} messages.
     * @function encodeDelimited
     * @memberof OrderRequest
     * @static
     * @param {IOrderRequest} message OrderRequest message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    OrderRequest.encodeDelimited = function encodeDelimited(message, writer) {
        return this.encode(message, writer).ldelim();
    };

    /**
     * Decodes an OrderRequest message from the specified reader or buffer.
     * @function decode
     * @memberof OrderRequest
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @param {number} [length] Message length if known beforehand
     * @returns {OrderRequest} OrderRequest
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    OrderRequest.decode = function decode(reader, length, error) {
        if (!(reader instanceof $Reader))
            reader = $Reader.create(reader);
        var end = length === undefined ? reader.len : reader.pos + length, message = new $root.OrderRequest();
        while (reader.pos < end) {
            var tag = reader.uint32();
            if (tag === error)
                break;
            switch (tag >>> 3) {
            case 1: {
                    message.credential = reader.string();
                    break;
                }
            case 2: {
                    if (!(message.entries && message.entries.length))
                        message.entries = [];
                    message.entries.push(reader.string());
                    break;
                }
            case 3: {
                    message.addressKey = reader.string();
                    break;
                }
            case 4: {
                    if (!(message.coupons && message.coupons.length))
                        message.coupons = [];
                    message.coupons.push(reader.string());
                    break;
                }
            default:
                reader.skipType(tag & 7);
                break;
            }
        }
        return message;
    };

    /**
     * Decodes an OrderRequest message from the specified reader or buffer, length delimited.
     * @function decodeDelimited
     * @memberof OrderRequest
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @returns {OrderRequest} OrderRequest
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    OrderRequest.decodeDelimited = function decodeDelimited(reader) {
        if (!(reader instanceof $Reader))
            reader = new $Reader(reader);
        return this.decode(reader, reader.uint32());
    };

    /**
     * Verifies an OrderRequest message.
     * @function verify
     * @memberof OrderRequest
     * @static
     * @param {Object.<string,*>} message Plain object to verify
     * @returns {string|null} `null` if valid, otherwise the reason why it is not
     */
    OrderRequest.verify = function verify(message) {
        if (typeof message !== "object" || message === null)
            return "object expected";
        if (message.credential != null && message.hasOwnProperty("credential"))
            if (!$util.isString(message.credential))
                return "credential: string expected";
        if (message.entries != null && message.hasOwnProperty("entries")) {
            if (!Array.isArray(message.entries))
                return "entries: array expected";
            for (var i = 0; i < message.entries.length; ++i)
                if (!$util.isString(message.entries[i]))
                    return "entries: string[] expected";
        }
        if (message.addressKey != null && message.hasOwnProperty("addressKey"))
            if (!$util.isString(message.addressKey))
                return "addressKey: string expected";
        if (message.coupons != null && message.hasOwnProperty("coupons")) {
            if (!Array.isArray(message.coupons))
                return "coupons: array expected";
            for (var i = 0; i < message.coupons.length; ++i)
                if (!$util.isString(message.coupons[i]))
                    return "coupons: string[] expected";
        }
        return null;
    };

    /**
     * Creates an OrderRequest message from a plain object. Also converts values to their respective internal types.
     * @function fromObject
     * @memberof OrderRequest
     * @static
     * @param {Object.<string,*>} object Plain object
     * @returns {OrderRequest} OrderRequest
     */
    OrderRequest.fromObject = function fromObject(object) {
        if (object instanceof $root.OrderRequest)
            return object;
        var message = new $root.OrderRequest();
        if (object.credential != null)
            message.credential = String(object.credential);
        if (object.entries) {
            if (!Array.isArray(object.entries))
                throw TypeError(".OrderRequest.entries: array expected");
            message.entries = [];
            for (var i = 0; i < object.entries.length; ++i)
                message.entries[i] = String(object.entries[i]);
        }
        if (object.addressKey != null)
            message.addressKey = String(object.addressKey);
        if (object.coupons) {
            if (!Array.isArray(object.coupons))
                throw TypeError(".OrderRequest.coupons: array expected");
            message.coupons = [];
            for (var i = 0; i < object.coupons.length; ++i)
                message.coupons[i] = String(object.coupons[i]);
        }
        return message;
    };

    /**
     * Creates a plain object from an OrderRequest message. Also converts values to other types if specified.
     * @function toObject
     * @memberof OrderRequest
     * @static
     * @param {OrderRequest} message OrderRequest
     * @param {$protobuf.IConversionOptions} [options] Conversion options
     * @returns {Object.<string,*>} Plain object
     */
    OrderRequest.toObject = function toObject(message, options) {
        if (!options)
            options = {};
        var object = {};
        if (options.arrays || options.defaults) {
            object.entries = [];
            object.coupons = [];
        }
        if (options.defaults) {
            object.credential = "";
            object.addressKey = "";
        }
        if (message.credential != null && message.hasOwnProperty("credential"))
            object.credential = message.credential;
        if (message.entries && message.entries.length) {
            object.entries = [];
            for (var j = 0; j < message.entries.length; ++j)
                object.entries[j] = message.entries[j];
        }
        if (message.addressKey != null && message.hasOwnProperty("addressKey"))
            object.addressKey = message.addressKey;
        if (message.coupons && message.coupons.length) {
            object.coupons = [];
            for (var j = 0; j < message.coupons.length; ++j)
                object.coupons[j] = message.coupons[j];
        }
        return object;
    };

    /**
     * Converts this OrderRequest to JSON.
     * @function toJSON
     * @memberof OrderRequest
     * @instance
     * @returns {Object.<string,*>} JSON object
     */
    OrderRequest.prototype.toJSON = function toJSON() {
        return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
    };

    /**
     * Gets the default type url for OrderRequest
     * @function getTypeUrl
     * @memberof OrderRequest
     * @static
     * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
     * @returns {string} The default type url
     */
    OrderRequest.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
        if (typeUrlPrefix === undefined) {
            typeUrlPrefix = "type.googleapis.com";
        }
        return typeUrlPrefix + "/OrderRequest";
    };

    return OrderRequest;
})();

/**
 * OrderResult enum.
 * @exports OrderResult
 * @enum {number}
 * @property {number} SUCCESS=0 SUCCESS value
 * @property {number} INVALID_COUPON_USAGE=1 INVALID_COUPON_USAGE value
 * @property {number} INVALID_ENTRY=2 INVALID_ENTRY value
 * @property {number} INVALID_ADDRESS=3 INVALID_ADDRESS value
 * @property {number} INVALID_AMOUNT=4 INVALID_AMOUNT value
 */
$root.OrderResult = (function() {
    var valuesById = {}, values = Object.create(valuesById);
    values[valuesById[0] = "SUCCESS"] = 0;
    values[valuesById[1] = "INVALID_COUPON_USAGE"] = 1;
    values[valuesById[2] = "INVALID_ENTRY"] = 2;
    values[valuesById[3] = "INVALID_ADDRESS"] = 3;
    values[valuesById[4] = "INVALID_AMOUNT"] = 4;
    return values;
})();

/**
 * OrderFailureReason enum.
 * @exports OrderFailureReason
 * @enum {number}
 * @property {number} SOLD_OUT=0 SOLD_OUT value
 * @property {number} INVALID_KEY=1 INVALID_KEY value
 * @property {number} USER_MISMATCH=2 USER_MISMATCH value
 */
$root.OrderFailureReason = (function() {
    var valuesById = {}, values = Object.create(valuesById);
    values[valuesById[0] = "SOLD_OUT"] = 0;
    values[valuesById[1] = "INVALID_KEY"] = 1;
    values[valuesById[2] = "USER_MISMATCH"] = 2;
    return values;
})();

$root.FailedEntry = (function() {

    /**
     * Properties of a FailedEntry.
     * @exports IFailedEntry
     * @interface IFailedEntry
     * @property {string|null} [entryID] FailedEntry entryID
     * @property {OrderFailureReason|null} [reason] FailedEntry reason
     * @property {number|null} [lackAmount] FailedEntry lackAmount
     */

    /**
     * Constructs a new FailedEntry.
     * @exports FailedEntry
     * @classdesc Represents a FailedEntry.
     * @implements IFailedEntry
     * @constructor
     * @param {IFailedEntry=} [properties] Properties to set
     */
    function FailedEntry(properties) {
        if (properties)
            for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                if (properties[keys[i]] != null)
                    this[keys[i]] = properties[keys[i]];
    }

    /**
     * FailedEntry entryID.
     * @member {string} entryID
     * @memberof FailedEntry
     * @instance
     */
    FailedEntry.prototype.entryID = "";

    /**
     * FailedEntry reason.
     * @member {OrderFailureReason} reason
     * @memberof FailedEntry
     * @instance
     */
    FailedEntry.prototype.reason = 0;

    /**
     * FailedEntry lackAmount.
     * @member {number} lackAmount
     * @memberof FailedEntry
     * @instance
     */
    FailedEntry.prototype.lackAmount = 0;

    /**
     * Creates a new FailedEntry instance using the specified properties.
     * @function create
     * @memberof FailedEntry
     * @static
     * @param {IFailedEntry=} [properties] Properties to set
     * @returns {FailedEntry} FailedEntry instance
     */
    FailedEntry.create = function create(properties) {
        return new FailedEntry(properties);
    };

    /**
     * Encodes the specified FailedEntry message. Does not implicitly {@link FailedEntry.verify|verify} messages.
     * @function encode
     * @memberof FailedEntry
     * @static
     * @param {IFailedEntry} message FailedEntry message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    FailedEntry.encode = function encode(message, writer) {
        if (!writer)
            writer = $Writer.create();
        if (message.entryID != null && Object.hasOwnProperty.call(message, "entryID"))
            writer.uint32(/* id 1, wireType 2 =*/10).string(message.entryID);
        if (message.reason != null && Object.hasOwnProperty.call(message, "reason"))
            writer.uint32(/* id 3, wireType 0 =*/24).int32(message.reason);
        if (message.lackAmount != null && Object.hasOwnProperty.call(message, "lackAmount"))
            writer.uint32(/* id 4, wireType 0 =*/32).uint32(message.lackAmount);
        return writer;
    };

    /**
     * Encodes the specified FailedEntry message, length delimited. Does not implicitly {@link FailedEntry.verify|verify} messages.
     * @function encodeDelimited
     * @memberof FailedEntry
     * @static
     * @param {IFailedEntry} message FailedEntry message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    FailedEntry.encodeDelimited = function encodeDelimited(message, writer) {
        return this.encode(message, writer).ldelim();
    };

    /**
     * Decodes a FailedEntry message from the specified reader or buffer.
     * @function decode
     * @memberof FailedEntry
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @param {number} [length] Message length if known beforehand
     * @returns {FailedEntry} FailedEntry
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    FailedEntry.decode = function decode(reader, length, error) {
        if (!(reader instanceof $Reader))
            reader = $Reader.create(reader);
        var end = length === undefined ? reader.len : reader.pos + length, message = new $root.FailedEntry();
        while (reader.pos < end) {
            var tag = reader.uint32();
            if (tag === error)
                break;
            switch (tag >>> 3) {
            case 1: {
                    message.entryID = reader.string();
                    break;
                }
            case 3: {
                    message.reason = reader.int32();
                    break;
                }
            case 4: {
                    message.lackAmount = reader.uint32();
                    break;
                }
            default:
                reader.skipType(tag & 7);
                break;
            }
        }
        return message;
    };

    /**
     * Decodes a FailedEntry message from the specified reader or buffer, length delimited.
     * @function decodeDelimited
     * @memberof FailedEntry
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @returns {FailedEntry} FailedEntry
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    FailedEntry.decodeDelimited = function decodeDelimited(reader) {
        if (!(reader instanceof $Reader))
            reader = new $Reader(reader);
        return this.decode(reader, reader.uint32());
    };

    /**
     * Verifies a FailedEntry message.
     * @function verify
     * @memberof FailedEntry
     * @static
     * @param {Object.<string,*>} message Plain object to verify
     * @returns {string|null} `null` if valid, otherwise the reason why it is not
     */
    FailedEntry.verify = function verify(message) {
        if (typeof message !== "object" || message === null)
            return "object expected";
        if (message.entryID != null && message.hasOwnProperty("entryID"))
            if (!$util.isString(message.entryID))
                return "entryID: string expected";
        if (message.reason != null && message.hasOwnProperty("reason"))
            switch (message.reason) {
            default:
                return "reason: enum value expected";
            case 0:
            case 1:
            case 2:
                break;
            }
        if (message.lackAmount != null && message.hasOwnProperty("lackAmount"))
            if (!$util.isInteger(message.lackAmount))
                return "lackAmount: integer expected";
        return null;
    };

    /**
     * Creates a FailedEntry message from a plain object. Also converts values to their respective internal types.
     * @function fromObject
     * @memberof FailedEntry
     * @static
     * @param {Object.<string,*>} object Plain object
     * @returns {FailedEntry} FailedEntry
     */
    FailedEntry.fromObject = function fromObject(object) {
        if (object instanceof $root.FailedEntry)
            return object;
        var message = new $root.FailedEntry();
        if (object.entryID != null)
            message.entryID = String(object.entryID);
        switch (object.reason) {
        default:
            if (typeof object.reason === "number") {
                message.reason = object.reason;
                break;
            }
            break;
        case "SOLD_OUT":
        case 0:
            message.reason = 0;
            break;
        case "INVALID_KEY":
        case 1:
            message.reason = 1;
            break;
        case "USER_MISMATCH":
        case 2:
            message.reason = 2;
            break;
        }
        if (object.lackAmount != null)
            message.lackAmount = object.lackAmount >>> 0;
        return message;
    };

    /**
     * Creates a plain object from a FailedEntry message. Also converts values to other types if specified.
     * @function toObject
     * @memberof FailedEntry
     * @static
     * @param {FailedEntry} message FailedEntry
     * @param {$protobuf.IConversionOptions} [options] Conversion options
     * @returns {Object.<string,*>} Plain object
     */
    FailedEntry.toObject = function toObject(message, options) {
        if (!options)
            options = {};
        var object = {};
        if (options.defaults) {
            object.entryID = "";
            object.reason = options.enums === String ? "SOLD_OUT" : 0;
            object.lackAmount = 0;
        }
        if (message.entryID != null && message.hasOwnProperty("entryID"))
            object.entryID = message.entryID;
        if (message.reason != null && message.hasOwnProperty("reason"))
            object.reason = options.enums === String ? $root.OrderFailureReason[message.reason] === undefined ? message.reason : $root.OrderFailureReason[message.reason] : message.reason;
        if (message.lackAmount != null && message.hasOwnProperty("lackAmount"))
            object.lackAmount = message.lackAmount;
        return object;
    };

    /**
     * Converts this FailedEntry to JSON.
     * @function toJSON
     * @memberof FailedEntry
     * @instance
     * @returns {Object.<string,*>} JSON object
     */
    FailedEntry.prototype.toJSON = function toJSON() {
        return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
    };

    /**
     * Gets the default type url for FailedEntry
     * @function getTypeUrl
     * @memberof FailedEntry
     * @static
     * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
     * @returns {string} The default type url
     */
    FailedEntry.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
        if (typeUrlPrefix === undefined) {
            typeUrlPrefix = "type.googleapis.com";
        }
        return typeUrlPrefix + "/FailedEntry";
    };

    return FailedEntry;
})();

$root.OrderResponse = (function() {

    /**
     * Properties of an OrderResponse.
     * @exports IOrderResponse
     * @interface IOrderResponse
     * @property {OrderResult|null} [result] OrderResponse result
     * @property {Array.<IFailedEntry>|null} [failureDetail] OrderResponse failureDetail
     * @property {string|null} [couponFailureDetail] OrderResponse couponFailureDetail
     * @property {string|null} [orderKey] OrderResponse orderKey
     * @property {IDecimal|null} [totalAmount] OrderResponse totalAmount
     */

    /**
     * Constructs a new OrderResponse.
     * @exports OrderResponse
     * @classdesc the result for creating an order
     * if the result is success, then the orderKey is the generated
     * and encrypted primary key
     * @implements IOrderResponse
     * @constructor
     * @param {IOrderResponse=} [properties] Properties to set
     */
    function OrderResponse(properties) {
        this.failureDetail = [];
        if (properties)
            for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                if (properties[keys[i]] != null)
                    this[keys[i]] = properties[keys[i]];
    }

    /**
     * OrderResponse result.
     * @member {OrderResult} result
     * @memberof OrderResponse
     * @instance
     */
    OrderResponse.prototype.result = 0;

    /**
     * OrderResponse failureDetail.
     * @member {Array.<IFailedEntry>} failureDetail
     * @memberof OrderResponse
     * @instance
     */
    OrderResponse.prototype.failureDetail = $util.emptyArray;

    /**
     * OrderResponse couponFailureDetail.
     * @member {string} couponFailureDetail
     * @memberof OrderResponse
     * @instance
     */
    OrderResponse.prototype.couponFailureDetail = "";

    /**
     * OrderResponse orderKey.
     * @member {string} orderKey
     * @memberof OrderResponse
     * @instance
     */
    OrderResponse.prototype.orderKey = "";

    /**
     * OrderResponse totalAmount.
     * @member {IDecimal|null|undefined} totalAmount
     * @memberof OrderResponse
     * @instance
     */
    OrderResponse.prototype.totalAmount = null;

    /**
     * Creates a new OrderResponse instance using the specified properties.
     * @function create
     * @memberof OrderResponse
     * @static
     * @param {IOrderResponse=} [properties] Properties to set
     * @returns {OrderResponse} OrderResponse instance
     */
    OrderResponse.create = function create(properties) {
        return new OrderResponse(properties);
    };

    /**
     * Encodes the specified OrderResponse message. Does not implicitly {@link OrderResponse.verify|verify} messages.
     * @function encode
     * @memberof OrderResponse
     * @static
     * @param {IOrderResponse} message OrderResponse message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    OrderResponse.encode = function encode(message, writer) {
        if (!writer)
            writer = $Writer.create();
        if (message.result != null && Object.hasOwnProperty.call(message, "result"))
            writer.uint32(/* id 1, wireType 0 =*/8).int32(message.result);
        if (message.failureDetail != null && message.failureDetail.length)
            for (var i = 0; i < message.failureDetail.length; ++i)
                $root.FailedEntry.encode(message.failureDetail[i], writer.uint32(/* id 2, wireType 2 =*/18).fork()).ldelim();
        if (message.couponFailureDetail != null && Object.hasOwnProperty.call(message, "couponFailureDetail"))
            writer.uint32(/* id 3, wireType 2 =*/26).string(message.couponFailureDetail);
        if (message.orderKey != null && Object.hasOwnProperty.call(message, "orderKey"))
            writer.uint32(/* id 4, wireType 2 =*/34).string(message.orderKey);
        if (message.totalAmount != null && Object.hasOwnProperty.call(message, "totalAmount"))
            $root.Decimal.encode(message.totalAmount, writer.uint32(/* id 5, wireType 2 =*/42).fork()).ldelim();
        return writer;
    };

    /**
     * Encodes the specified OrderResponse message, length delimited. Does not implicitly {@link OrderResponse.verify|verify} messages.
     * @function encodeDelimited
     * @memberof OrderResponse
     * @static
     * @param {IOrderResponse} message OrderResponse message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    OrderResponse.encodeDelimited = function encodeDelimited(message, writer) {
        return this.encode(message, writer).ldelim();
    };

    /**
     * Decodes an OrderResponse message from the specified reader or buffer.
     * @function decode
     * @memberof OrderResponse
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @param {number} [length] Message length if known beforehand
     * @returns {OrderResponse} OrderResponse
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    OrderResponse.decode = function decode(reader, length, error) {
        if (!(reader instanceof $Reader))
            reader = $Reader.create(reader);
        var end = length === undefined ? reader.len : reader.pos + length, message = new $root.OrderResponse();
        while (reader.pos < end) {
            var tag = reader.uint32();
            if (tag === error)
                break;
            switch (tag >>> 3) {
            case 1: {
                    message.result = reader.int32();
                    break;
                }
            case 2: {
                    if (!(message.failureDetail && message.failureDetail.length))
                        message.failureDetail = [];
                    message.failureDetail.push($root.FailedEntry.decode(reader, reader.uint32()));
                    break;
                }
            case 3: {
                    message.couponFailureDetail = reader.string();
                    break;
                }
            case 4: {
                    message.orderKey = reader.string();
                    break;
                }
            case 5: {
                    message.totalAmount = $root.Decimal.decode(reader, reader.uint32());
                    break;
                }
            default:
                reader.skipType(tag & 7);
                break;
            }
        }
        return message;
    };

    /**
     * Decodes an OrderResponse message from the specified reader or buffer, length delimited.
     * @function decodeDelimited
     * @memberof OrderResponse
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @returns {OrderResponse} OrderResponse
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    OrderResponse.decodeDelimited = function decodeDelimited(reader) {
        if (!(reader instanceof $Reader))
            reader = new $Reader(reader);
        return this.decode(reader, reader.uint32());
    };

    /**
     * Verifies an OrderResponse message.
     * @function verify
     * @memberof OrderResponse
     * @static
     * @param {Object.<string,*>} message Plain object to verify
     * @returns {string|null} `null` if valid, otherwise the reason why it is not
     */
    OrderResponse.verify = function verify(message) {
        if (typeof message !== "object" || message === null)
            return "object expected";
        if (message.result != null && message.hasOwnProperty("result"))
            switch (message.result) {
            default:
                return "result: enum value expected";
            case 0:
            case 1:
            case 2:
            case 3:
            case 4:
                break;
            }
        if (message.failureDetail != null && message.hasOwnProperty("failureDetail")) {
            if (!Array.isArray(message.failureDetail))
                return "failureDetail: array expected";
            for (var i = 0; i < message.failureDetail.length; ++i) {
                var error = $root.FailedEntry.verify(message.failureDetail[i]);
                if (error)
                    return "failureDetail." + error;
            }
        }
        if (message.couponFailureDetail != null && message.hasOwnProperty("couponFailureDetail"))
            if (!$util.isString(message.couponFailureDetail))
                return "couponFailureDetail: string expected";
        if (message.orderKey != null && message.hasOwnProperty("orderKey"))
            if (!$util.isString(message.orderKey))
                return "orderKey: string expected";
        if (message.totalAmount != null && message.hasOwnProperty("totalAmount")) {
            var error = $root.Decimal.verify(message.totalAmount);
            if (error)
                return "totalAmount." + error;
        }
        return null;
    };

    /**
     * Creates an OrderResponse message from a plain object. Also converts values to their respective internal types.
     * @function fromObject
     * @memberof OrderResponse
     * @static
     * @param {Object.<string,*>} object Plain object
     * @returns {OrderResponse} OrderResponse
     */
    OrderResponse.fromObject = function fromObject(object) {
        if (object instanceof $root.OrderResponse)
            return object;
        var message = new $root.OrderResponse();
        switch (object.result) {
        default:
            if (typeof object.result === "number") {
                message.result = object.result;
                break;
            }
            break;
        case "SUCCESS":
        case 0:
            message.result = 0;
            break;
        case "INVALID_COUPON_USAGE":
        case 1:
            message.result = 1;
            break;
        case "INVALID_ENTRY":
        case 2:
            message.result = 2;
            break;
        case "INVALID_ADDRESS":
        case 3:
            message.result = 3;
            break;
        case "INVALID_AMOUNT":
        case 4:
            message.result = 4;
            break;
        }
        if (object.failureDetail) {
            if (!Array.isArray(object.failureDetail))
                throw TypeError(".OrderResponse.failureDetail: array expected");
            message.failureDetail = [];
            for (var i = 0; i < object.failureDetail.length; ++i) {
                if (typeof object.failureDetail[i] !== "object")
                    throw TypeError(".OrderResponse.failureDetail: object expected");
                message.failureDetail[i] = $root.FailedEntry.fromObject(object.failureDetail[i]);
            }
        }
        if (object.couponFailureDetail != null)
            message.couponFailureDetail = String(object.couponFailureDetail);
        if (object.orderKey != null)
            message.orderKey = String(object.orderKey);
        if (object.totalAmount != null) {
            if (typeof object.totalAmount !== "object")
                throw TypeError(".OrderResponse.totalAmount: object expected");
            message.totalAmount = $root.Decimal.fromObject(object.totalAmount);
        }
        return message;
    };

    /**
     * Creates a plain object from an OrderResponse message. Also converts values to other types if specified.
     * @function toObject
     * @memberof OrderResponse
     * @static
     * @param {OrderResponse} message OrderResponse
     * @param {$protobuf.IConversionOptions} [options] Conversion options
     * @returns {Object.<string,*>} Plain object
     */
    OrderResponse.toObject = function toObject(message, options) {
        if (!options)
            options = {};
        var object = {};
        if (options.arrays || options.defaults)
            object.failureDetail = [];
        if (options.defaults) {
            object.result = options.enums === String ? "SUCCESS" : 0;
            object.couponFailureDetail = "";
            object.orderKey = "";
            object.totalAmount = null;
        }
        if (message.result != null && message.hasOwnProperty("result"))
            object.result = options.enums === String ? $root.OrderResult[message.result] === undefined ? message.result : $root.OrderResult[message.result] : message.result;
        if (message.failureDetail && message.failureDetail.length) {
            object.failureDetail = [];
            for (var j = 0; j < message.failureDetail.length; ++j)
                object.failureDetail[j] = $root.FailedEntry.toObject(message.failureDetail[j], options);
        }
        if (message.couponFailureDetail != null && message.hasOwnProperty("couponFailureDetail"))
            object.couponFailureDetail = message.couponFailureDetail;
        if (message.orderKey != null && message.hasOwnProperty("orderKey"))
            object.orderKey = message.orderKey;
        if (message.totalAmount != null && message.hasOwnProperty("totalAmount"))
            object.totalAmount = $root.Decimal.toObject(message.totalAmount, options);
        return object;
    };

    /**
     * Converts this OrderResponse to JSON.
     * @function toJSON
     * @memberof OrderResponse
     * @instance
     * @returns {Object.<string,*>} JSON object
     */
    OrderResponse.prototype.toJSON = function toJSON() {
        return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
    };

    /**
     * Gets the default type url for OrderResponse
     * @function getTypeUrl
     * @memberof OrderResponse
     * @static
     * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
     * @returns {string} The default type url
     */
    OrderResponse.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
        if (typeUrlPrefix === undefined) {
            typeUrlPrefix = "type.googleapis.com";
        }
        return typeUrlPrefix + "/OrderResponse";
    };

    return OrderResponse;
})();

/**
 * OrderState enum.
 * @exports OrderState
 * @enum {number}
 * @property {number} PENDING=0 PENDING value
 * @property {number} COMPLETED=1 COMPLETED value
 * @property {number} RECEIVED=2 RECEIVED value
 * @property {number} CANCELLED=3 CANCELLED value
 * @property {number} ANY_STATE=4 ANY_STATE value
 */
$root.OrderState = (function() {
    var valuesById = {}, values = Object.create(valuesById);
    values[valuesById[0] = "PENDING"] = 0;
    values[valuesById[1] = "COMPLETED"] = 1;
    values[valuesById[2] = "RECEIVED"] = 2;
    values[valuesById[3] = "CANCELLED"] = 3;
    values[valuesById[4] = "ANY_STATE"] = 4;
    return values;
})();

$root.OrderInfo = (function() {

    /**
     * Properties of an OrderInfo.
     * @exports IOrderInfo
     * @interface IOrderInfo
     * @property {string|null} [orderKey] OrderInfo orderKey
     * @property {string|null} [address] OrderInfo address
     * @property {number|Long|null} [orderDate] OrderInfo orderDate
     * @property {OrderState|null} [state] OrderInfo state
     * @property {IDecimal|null} [totalPrice] OrderInfo totalPrice
     */

    /**
     * Constructs a new OrderInfo.
     * @exports OrderInfo
     * @classdesc Represents an OrderInfo.
     * @implements IOrderInfo
     * @constructor
     * @param {IOrderInfo=} [properties] Properties to set
     */
    function OrderInfo(properties) {
        if (properties)
            for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                if (properties[keys[i]] != null)
                    this[keys[i]] = properties[keys[i]];
    }

    /**
     * OrderInfo orderKey.
     * @member {string} orderKey
     * @memberof OrderInfo
     * @instance
     */
    OrderInfo.prototype.orderKey = "";

    /**
     * OrderInfo address.
     * @member {string} address
     * @memberof OrderInfo
     * @instance
     */
    OrderInfo.prototype.address = "";

    /**
     * OrderInfo orderDate.
     * @member {number|Long} orderDate
     * @memberof OrderInfo
     * @instance
     */
    OrderInfo.prototype.orderDate = $util.Long ? $util.Long.fromBits(0,0,true) : 0;

    /**
     * OrderInfo state.
     * @member {OrderState} state
     * @memberof OrderInfo
     * @instance
     */
    OrderInfo.prototype.state = 0;

    /**
     * OrderInfo totalPrice.
     * @member {IDecimal|null|undefined} totalPrice
     * @memberof OrderInfo
     * @instance
     */
    OrderInfo.prototype.totalPrice = null;

    /**
     * Creates a new OrderInfo instance using the specified properties.
     * @function create
     * @memberof OrderInfo
     * @static
     * @param {IOrderInfo=} [properties] Properties to set
     * @returns {OrderInfo} OrderInfo instance
     */
    OrderInfo.create = function create(properties) {
        return new OrderInfo(properties);
    };

    /**
     * Encodes the specified OrderInfo message. Does not implicitly {@link OrderInfo.verify|verify} messages.
     * @function encode
     * @memberof OrderInfo
     * @static
     * @param {IOrderInfo} message OrderInfo message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    OrderInfo.encode = function encode(message, writer) {
        if (!writer)
            writer = $Writer.create();
        if (message.orderKey != null && Object.hasOwnProperty.call(message, "orderKey"))
            writer.uint32(/* id 1, wireType 2 =*/10).string(message.orderKey);
        if (message.address != null && Object.hasOwnProperty.call(message, "address"))
            writer.uint32(/* id 2, wireType 2 =*/18).string(message.address);
        if (message.orderDate != null && Object.hasOwnProperty.call(message, "orderDate"))
            writer.uint32(/* id 3, wireType 0 =*/24).uint64(message.orderDate);
        if (message.state != null && Object.hasOwnProperty.call(message, "state"))
            writer.uint32(/* id 4, wireType 0 =*/32).int32(message.state);
        if (message.totalPrice != null && Object.hasOwnProperty.call(message, "totalPrice"))
            $root.Decimal.encode(message.totalPrice, writer.uint32(/* id 5, wireType 2 =*/42).fork()).ldelim();
        return writer;
    };

    /**
     * Encodes the specified OrderInfo message, length delimited. Does not implicitly {@link OrderInfo.verify|verify} messages.
     * @function encodeDelimited
     * @memberof OrderInfo
     * @static
     * @param {IOrderInfo} message OrderInfo message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    OrderInfo.encodeDelimited = function encodeDelimited(message, writer) {
        return this.encode(message, writer).ldelim();
    };

    /**
     * Decodes an OrderInfo message from the specified reader or buffer.
     * @function decode
     * @memberof OrderInfo
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @param {number} [length] Message length if known beforehand
     * @returns {OrderInfo} OrderInfo
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    OrderInfo.decode = function decode(reader, length, error) {
        if (!(reader instanceof $Reader))
            reader = $Reader.create(reader);
        var end = length === undefined ? reader.len : reader.pos + length, message = new $root.OrderInfo();
        while (reader.pos < end) {
            var tag = reader.uint32();
            if (tag === error)
                break;
            switch (tag >>> 3) {
            case 1: {
                    message.orderKey = reader.string();
                    break;
                }
            case 2: {
                    message.address = reader.string();
                    break;
                }
            case 3: {
                    message.orderDate = reader.uint64();
                    break;
                }
            case 4: {
                    message.state = reader.int32();
                    break;
                }
            case 5: {
                    message.totalPrice = $root.Decimal.decode(reader, reader.uint32());
                    break;
                }
            default:
                reader.skipType(tag & 7);
                break;
            }
        }
        return message;
    };

    /**
     * Decodes an OrderInfo message from the specified reader or buffer, length delimited.
     * @function decodeDelimited
     * @memberof OrderInfo
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @returns {OrderInfo} OrderInfo
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    OrderInfo.decodeDelimited = function decodeDelimited(reader) {
        if (!(reader instanceof $Reader))
            reader = new $Reader(reader);
        return this.decode(reader, reader.uint32());
    };

    /**
     * Verifies an OrderInfo message.
     * @function verify
     * @memberof OrderInfo
     * @static
     * @param {Object.<string,*>} message Plain object to verify
     * @returns {string|null} `null` if valid, otherwise the reason why it is not
     */
    OrderInfo.verify = function verify(message) {
        if (typeof message !== "object" || message === null)
            return "object expected";
        if (message.orderKey != null && message.hasOwnProperty("orderKey"))
            if (!$util.isString(message.orderKey))
                return "orderKey: string expected";
        if (message.address != null && message.hasOwnProperty("address"))
            if (!$util.isString(message.address))
                return "address: string expected";
        if (message.orderDate != null && message.hasOwnProperty("orderDate"))
            if (!$util.isInteger(message.orderDate) && !(message.orderDate && $util.isInteger(message.orderDate.low) && $util.isInteger(message.orderDate.high)))
                return "orderDate: integer|Long expected";
        if (message.state != null && message.hasOwnProperty("state"))
            switch (message.state) {
            default:
                return "state: enum value expected";
            case 0:
            case 1:
            case 2:
            case 3:
            case 4:
                break;
            }
        if (message.totalPrice != null && message.hasOwnProperty("totalPrice")) {
            var error = $root.Decimal.verify(message.totalPrice);
            if (error)
                return "totalPrice." + error;
        }
        return null;
    };

    /**
     * Creates an OrderInfo message from a plain object. Also converts values to their respective internal types.
     * @function fromObject
     * @memberof OrderInfo
     * @static
     * @param {Object.<string,*>} object Plain object
     * @returns {OrderInfo} OrderInfo
     */
    OrderInfo.fromObject = function fromObject(object) {
        if (object instanceof $root.OrderInfo)
            return object;
        var message = new $root.OrderInfo();
        if (object.orderKey != null)
            message.orderKey = String(object.orderKey);
        if (object.address != null)
            message.address = String(object.address);
        if (object.orderDate != null)
            if ($util.Long)
                (message.orderDate = $util.Long.fromValue(object.orderDate)).unsigned = true;
            else if (typeof object.orderDate === "string")
                message.orderDate = parseInt(object.orderDate, 10);
            else if (typeof object.orderDate === "number")
                message.orderDate = object.orderDate;
            else if (typeof object.orderDate === "object")
                message.orderDate = new $util.LongBits(object.orderDate.low >>> 0, object.orderDate.high >>> 0).toNumber(true);
        switch (object.state) {
        default:
            if (typeof object.state === "number") {
                message.state = object.state;
                break;
            }
            break;
        case "PENDING":
        case 0:
            message.state = 0;
            break;
        case "COMPLETED":
        case 1:
            message.state = 1;
            break;
        case "RECEIVED":
        case 2:
            message.state = 2;
            break;
        case "CANCELLED":
        case 3:
            message.state = 3;
            break;
        case "ANY_STATE":
        case 4:
            message.state = 4;
            break;
        }
        if (object.totalPrice != null) {
            if (typeof object.totalPrice !== "object")
                throw TypeError(".OrderInfo.totalPrice: object expected");
            message.totalPrice = $root.Decimal.fromObject(object.totalPrice);
        }
        return message;
    };

    /**
     * Creates a plain object from an OrderInfo message. Also converts values to other types if specified.
     * @function toObject
     * @memberof OrderInfo
     * @static
     * @param {OrderInfo} message OrderInfo
     * @param {$protobuf.IConversionOptions} [options] Conversion options
     * @returns {Object.<string,*>} Plain object
     */
    OrderInfo.toObject = function toObject(message, options) {
        if (!options)
            options = {};
        var object = {};
        if (options.defaults) {
            object.orderKey = "";
            object.address = "";
            if ($util.Long) {
                var long = new $util.Long(0, 0, true);
                object.orderDate = options.longs === String ? long.toString() : options.longs === Number ? long.toNumber() : long;
            } else
                object.orderDate = options.longs === String ? "0" : 0;
            object.state = options.enums === String ? "PENDING" : 0;
            object.totalPrice = null;
        }
        if (message.orderKey != null && message.hasOwnProperty("orderKey"))
            object.orderKey = message.orderKey;
        if (message.address != null && message.hasOwnProperty("address"))
            object.address = message.address;
        if (message.orderDate != null && message.hasOwnProperty("orderDate"))
            if (typeof message.orderDate === "number")
                object.orderDate = options.longs === String ? String(message.orderDate) : message.orderDate;
            else
                object.orderDate = options.longs === String ? $util.Long.prototype.toString.call(message.orderDate) : options.longs === Number ? new $util.LongBits(message.orderDate.low >>> 0, message.orderDate.high >>> 0).toNumber(true) : message.orderDate;
        if (message.state != null && message.hasOwnProperty("state"))
            object.state = options.enums === String ? $root.OrderState[message.state] === undefined ? message.state : $root.OrderState[message.state] : message.state;
        if (message.totalPrice != null && message.hasOwnProperty("totalPrice"))
            object.totalPrice = $root.Decimal.toObject(message.totalPrice, options);
        return object;
    };

    /**
     * Converts this OrderInfo to JSON.
     * @function toJSON
     * @memberof OrderInfo
     * @instance
     * @returns {Object.<string,*>} JSON object
     */
    OrderInfo.prototype.toJSON = function toJSON() {
        return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
    };

    /**
     * Gets the default type url for OrderInfo
     * @function getTypeUrl
     * @memberof OrderInfo
     * @static
     * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
     * @returns {string} The default type url
     */
    OrderInfo.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
        if (typeUrlPrefix === undefined) {
            typeUrlPrefix = "type.googleapis.com";
        }
        return typeUrlPrefix + "/OrderInfo";
    };

    return OrderInfo;
})();

$root.OrderInfoResponse = (function() {

    /**
     * Properties of an OrderInfoResponse.
     * @exports IOrderInfoResponse
     * @interface IOrderInfoResponse
     * @property {boolean|null} [more] OrderInfoResponse more
     * @property {Array.<IOrderInfo>|null} [infos] OrderInfoResponse infos
     */

    /**
     * Constructs a new OrderInfoResponse.
     * @exports OrderInfoResponse
     * @classdesc Represents an OrderInfoResponse.
     * @implements IOrderInfoResponse
     * @constructor
     * @param {IOrderInfoResponse=} [properties] Properties to set
     */
    function OrderInfoResponse(properties) {
        this.infos = [];
        if (properties)
            for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                if (properties[keys[i]] != null)
                    this[keys[i]] = properties[keys[i]];
    }

    /**
     * OrderInfoResponse more.
     * @member {boolean} more
     * @memberof OrderInfoResponse
     * @instance
     */
    OrderInfoResponse.prototype.more = false;

    /**
     * OrderInfoResponse infos.
     * @member {Array.<IOrderInfo>} infos
     * @memberof OrderInfoResponse
     * @instance
     */
    OrderInfoResponse.prototype.infos = $util.emptyArray;

    /**
     * Creates a new OrderInfoResponse instance using the specified properties.
     * @function create
     * @memberof OrderInfoResponse
     * @static
     * @param {IOrderInfoResponse=} [properties] Properties to set
     * @returns {OrderInfoResponse} OrderInfoResponse instance
     */
    OrderInfoResponse.create = function create(properties) {
        return new OrderInfoResponse(properties);
    };

    /**
     * Encodes the specified OrderInfoResponse message. Does not implicitly {@link OrderInfoResponse.verify|verify} messages.
     * @function encode
     * @memberof OrderInfoResponse
     * @static
     * @param {IOrderInfoResponse} message OrderInfoResponse message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    OrderInfoResponse.encode = function encode(message, writer) {
        if (!writer)
            writer = $Writer.create();
        if (message.more != null && Object.hasOwnProperty.call(message, "more"))
            writer.uint32(/* id 1, wireType 0 =*/8).bool(message.more);
        if (message.infos != null && message.infos.length)
            for (var i = 0; i < message.infos.length; ++i)
                $root.OrderInfo.encode(message.infos[i], writer.uint32(/* id 2, wireType 2 =*/18).fork()).ldelim();
        return writer;
    };

    /**
     * Encodes the specified OrderInfoResponse message, length delimited. Does not implicitly {@link OrderInfoResponse.verify|verify} messages.
     * @function encodeDelimited
     * @memberof OrderInfoResponse
     * @static
     * @param {IOrderInfoResponse} message OrderInfoResponse message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    OrderInfoResponse.encodeDelimited = function encodeDelimited(message, writer) {
        return this.encode(message, writer).ldelim();
    };

    /**
     * Decodes an OrderInfoResponse message from the specified reader or buffer.
     * @function decode
     * @memberof OrderInfoResponse
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @param {number} [length] Message length if known beforehand
     * @returns {OrderInfoResponse} OrderInfoResponse
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    OrderInfoResponse.decode = function decode(reader, length, error) {
        if (!(reader instanceof $Reader))
            reader = $Reader.create(reader);
        var end = length === undefined ? reader.len : reader.pos + length, message = new $root.OrderInfoResponse();
        while (reader.pos < end) {
            var tag = reader.uint32();
            if (tag === error)
                break;
            switch (tag >>> 3) {
            case 1: {
                    message.more = reader.bool();
                    break;
                }
            case 2: {
                    if (!(message.infos && message.infos.length))
                        message.infos = [];
                    message.infos.push($root.OrderInfo.decode(reader, reader.uint32()));
                    break;
                }
            default:
                reader.skipType(tag & 7);
                break;
            }
        }
        return message;
    };

    /**
     * Decodes an OrderInfoResponse message from the specified reader or buffer, length delimited.
     * @function decodeDelimited
     * @memberof OrderInfoResponse
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @returns {OrderInfoResponse} OrderInfoResponse
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    OrderInfoResponse.decodeDelimited = function decodeDelimited(reader) {
        if (!(reader instanceof $Reader))
            reader = new $Reader(reader);
        return this.decode(reader, reader.uint32());
    };

    /**
     * Verifies an OrderInfoResponse message.
     * @function verify
     * @memberof OrderInfoResponse
     * @static
     * @param {Object.<string,*>} message Plain object to verify
     * @returns {string|null} `null` if valid, otherwise the reason why it is not
     */
    OrderInfoResponse.verify = function verify(message) {
        if (typeof message !== "object" || message === null)
            return "object expected";
        if (message.more != null && message.hasOwnProperty("more"))
            if (typeof message.more !== "boolean")
                return "more: boolean expected";
        if (message.infos != null && message.hasOwnProperty("infos")) {
            if (!Array.isArray(message.infos))
                return "infos: array expected";
            for (var i = 0; i < message.infos.length; ++i) {
                var error = $root.OrderInfo.verify(message.infos[i]);
                if (error)
                    return "infos." + error;
            }
        }
        return null;
    };

    /**
     * Creates an OrderInfoResponse message from a plain object. Also converts values to their respective internal types.
     * @function fromObject
     * @memberof OrderInfoResponse
     * @static
     * @param {Object.<string,*>} object Plain object
     * @returns {OrderInfoResponse} OrderInfoResponse
     */
    OrderInfoResponse.fromObject = function fromObject(object) {
        if (object instanceof $root.OrderInfoResponse)
            return object;
        var message = new $root.OrderInfoResponse();
        if (object.more != null)
            message.more = Boolean(object.more);
        if (object.infos) {
            if (!Array.isArray(object.infos))
                throw TypeError(".OrderInfoResponse.infos: array expected");
            message.infos = [];
            for (var i = 0; i < object.infos.length; ++i) {
                if (typeof object.infos[i] !== "object")
                    throw TypeError(".OrderInfoResponse.infos: object expected");
                message.infos[i] = $root.OrderInfo.fromObject(object.infos[i]);
            }
        }
        return message;
    };

    /**
     * Creates a plain object from an OrderInfoResponse message. Also converts values to other types if specified.
     * @function toObject
     * @memberof OrderInfoResponse
     * @static
     * @param {OrderInfoResponse} message OrderInfoResponse
     * @param {$protobuf.IConversionOptions} [options] Conversion options
     * @returns {Object.<string,*>} Plain object
     */
    OrderInfoResponse.toObject = function toObject(message, options) {
        if (!options)
            options = {};
        var object = {};
        if (options.arrays || options.defaults)
            object.infos = [];
        if (options.defaults)
            object.more = false;
        if (message.more != null && message.hasOwnProperty("more"))
            object.more = message.more;
        if (message.infos && message.infos.length) {
            object.infos = [];
            for (var j = 0; j < message.infos.length; ++j)
                object.infos[j] = $root.OrderInfo.toObject(message.infos[j], options);
        }
        return object;
    };

    /**
     * Converts this OrderInfoResponse to JSON.
     * @function toJSON
     * @memberof OrderInfoResponse
     * @instance
     * @returns {Object.<string,*>} JSON object
     */
    OrderInfoResponse.prototype.toJSON = function toJSON() {
        return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
    };

    /**
     * Gets the default type url for OrderInfoResponse
     * @function getTypeUrl
     * @memberof OrderInfoResponse
     * @static
     * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
     * @returns {string} The default type url
     */
    OrderInfoResponse.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
        if (typeUrlPrefix === undefined) {
            typeUrlPrefix = "type.googleapis.com";
        }
        return typeUrlPrefix + "/OrderInfoResponse";
    };

    return OrderInfoResponse;
})();

$root.OrderRecord = (function() {

    /**
     * Properties of an OrderRecord.
     * @exports IOrderRecord
     * @interface IOrderRecord
     * @property {string|null} [orderKey] OrderRecord orderKey
     * @property {string|null} [address] OrderRecord address
     * @property {number|Long|null} [orderDate] OrderRecord orderDate
     * @property {OrderState|null} [state] OrderRecord state
     * @property {IDecimal|null} [totalPrice] OrderRecord totalPrice
     * @property {IDecimal|null} [totalBenefit] OrderRecord totalBenefit
     */

    /**
     * Constructs a new OrderRecord.
     * @exports OrderRecord
     * @classdesc Represents an OrderRecord.
     * @implements IOrderRecord
     * @constructor
     * @param {IOrderRecord=} [properties] Properties to set
     */
    function OrderRecord(properties) {
        if (properties)
            for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                if (properties[keys[i]] != null)
                    this[keys[i]] = properties[keys[i]];
    }

    /**
     * OrderRecord orderKey.
     * @member {string} orderKey
     * @memberof OrderRecord
     * @instance
     */
    OrderRecord.prototype.orderKey = "";

    /**
     * OrderRecord address.
     * @member {string} address
     * @memberof OrderRecord
     * @instance
     */
    OrderRecord.prototype.address = "";

    /**
     * OrderRecord orderDate.
     * @member {number|Long} orderDate
     * @memberof OrderRecord
     * @instance
     */
    OrderRecord.prototype.orderDate = $util.Long ? $util.Long.fromBits(0,0,true) : 0;

    /**
     * OrderRecord state.
     * @member {OrderState} state
     * @memberof OrderRecord
     * @instance
     */
    OrderRecord.prototype.state = 0;

    /**
     * OrderRecord totalPrice.
     * @member {IDecimal|null|undefined} totalPrice
     * @memberof OrderRecord
     * @instance
     */
    OrderRecord.prototype.totalPrice = null;

    /**
     * OrderRecord totalBenefit.
     * @member {IDecimal|null|undefined} totalBenefit
     * @memberof OrderRecord
     * @instance
     */
    OrderRecord.prototype.totalBenefit = null;

    /**
     * Creates a new OrderRecord instance using the specified properties.
     * @function create
     * @memberof OrderRecord
     * @static
     * @param {IOrderRecord=} [properties] Properties to set
     * @returns {OrderRecord} OrderRecord instance
     */
    OrderRecord.create = function create(properties) {
        return new OrderRecord(properties);
    };

    /**
     * Encodes the specified OrderRecord message. Does not implicitly {@link OrderRecord.verify|verify} messages.
     * @function encode
     * @memberof OrderRecord
     * @static
     * @param {IOrderRecord} message OrderRecord message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    OrderRecord.encode = function encode(message, writer) {
        if (!writer)
            writer = $Writer.create();
        if (message.orderKey != null && Object.hasOwnProperty.call(message, "orderKey"))
            writer.uint32(/* id 1, wireType 2 =*/10).string(message.orderKey);
        if (message.address != null && Object.hasOwnProperty.call(message, "address"))
            writer.uint32(/* id 2, wireType 2 =*/18).string(message.address);
        if (message.orderDate != null && Object.hasOwnProperty.call(message, "orderDate"))
            writer.uint32(/* id 3, wireType 0 =*/24).uint64(message.orderDate);
        if (message.state != null && Object.hasOwnProperty.call(message, "state"))
            writer.uint32(/* id 4, wireType 0 =*/32).int32(message.state);
        if (message.totalPrice != null && Object.hasOwnProperty.call(message, "totalPrice"))
            $root.Decimal.encode(message.totalPrice, writer.uint32(/* id 5, wireType 2 =*/42).fork()).ldelim();
        if (message.totalBenefit != null && Object.hasOwnProperty.call(message, "totalBenefit"))
            $root.Decimal.encode(message.totalBenefit, writer.uint32(/* id 6, wireType 2 =*/50).fork()).ldelim();
        return writer;
    };

    /**
     * Encodes the specified OrderRecord message, length delimited. Does not implicitly {@link OrderRecord.verify|verify} messages.
     * @function encodeDelimited
     * @memberof OrderRecord
     * @static
     * @param {IOrderRecord} message OrderRecord message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    OrderRecord.encodeDelimited = function encodeDelimited(message, writer) {
        return this.encode(message, writer).ldelim();
    };

    /**
     * Decodes an OrderRecord message from the specified reader or buffer.
     * @function decode
     * @memberof OrderRecord
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @param {number} [length] Message length if known beforehand
     * @returns {OrderRecord} OrderRecord
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    OrderRecord.decode = function decode(reader, length, error) {
        if (!(reader instanceof $Reader))
            reader = $Reader.create(reader);
        var end = length === undefined ? reader.len : reader.pos + length, message = new $root.OrderRecord();
        while (reader.pos < end) {
            var tag = reader.uint32();
            if (tag === error)
                break;
            switch (tag >>> 3) {
            case 1: {
                    message.orderKey = reader.string();
                    break;
                }
            case 2: {
                    message.address = reader.string();
                    break;
                }
            case 3: {
                    message.orderDate = reader.uint64();
                    break;
                }
            case 4: {
                    message.state = reader.int32();
                    break;
                }
            case 5: {
                    message.totalPrice = $root.Decimal.decode(reader, reader.uint32());
                    break;
                }
            case 6: {
                    message.totalBenefit = $root.Decimal.decode(reader, reader.uint32());
                    break;
                }
            default:
                reader.skipType(tag & 7);
                break;
            }
        }
        return message;
    };

    /**
     * Decodes an OrderRecord message from the specified reader or buffer, length delimited.
     * @function decodeDelimited
     * @memberof OrderRecord
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @returns {OrderRecord} OrderRecord
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    OrderRecord.decodeDelimited = function decodeDelimited(reader) {
        if (!(reader instanceof $Reader))
            reader = new $Reader(reader);
        return this.decode(reader, reader.uint32());
    };

    /**
     * Verifies an OrderRecord message.
     * @function verify
     * @memberof OrderRecord
     * @static
     * @param {Object.<string,*>} message Plain object to verify
     * @returns {string|null} `null` if valid, otherwise the reason why it is not
     */
    OrderRecord.verify = function verify(message) {
        if (typeof message !== "object" || message === null)
            return "object expected";
        if (message.orderKey != null && message.hasOwnProperty("orderKey"))
            if (!$util.isString(message.orderKey))
                return "orderKey: string expected";
        if (message.address != null && message.hasOwnProperty("address"))
            if (!$util.isString(message.address))
                return "address: string expected";
        if (message.orderDate != null && message.hasOwnProperty("orderDate"))
            if (!$util.isInteger(message.orderDate) && !(message.orderDate && $util.isInteger(message.orderDate.low) && $util.isInteger(message.orderDate.high)))
                return "orderDate: integer|Long expected";
        if (message.state != null && message.hasOwnProperty("state"))
            switch (message.state) {
            default:
                return "state: enum value expected";
            case 0:
            case 1:
            case 2:
            case 3:
            case 4:
                break;
            }
        if (message.totalPrice != null && message.hasOwnProperty("totalPrice")) {
            var error = $root.Decimal.verify(message.totalPrice);
            if (error)
                return "totalPrice." + error;
        }
        if (message.totalBenefit != null && message.hasOwnProperty("totalBenefit")) {
            var error = $root.Decimal.verify(message.totalBenefit);
            if (error)
                return "totalBenefit." + error;
        }
        return null;
    };

    /**
     * Creates an OrderRecord message from a plain object. Also converts values to their respective internal types.
     * @function fromObject
     * @memberof OrderRecord
     * @static
     * @param {Object.<string,*>} object Plain object
     * @returns {OrderRecord} OrderRecord
     */
    OrderRecord.fromObject = function fromObject(object) {
        if (object instanceof $root.OrderRecord)
            return object;
        var message = new $root.OrderRecord();
        if (object.orderKey != null)
            message.orderKey = String(object.orderKey);
        if (object.address != null)
            message.address = String(object.address);
        if (object.orderDate != null)
            if ($util.Long)
                (message.orderDate = $util.Long.fromValue(object.orderDate)).unsigned = true;
            else if (typeof object.orderDate === "string")
                message.orderDate = parseInt(object.orderDate, 10);
            else if (typeof object.orderDate === "number")
                message.orderDate = object.orderDate;
            else if (typeof object.orderDate === "object")
                message.orderDate = new $util.LongBits(object.orderDate.low >>> 0, object.orderDate.high >>> 0).toNumber(true);
        switch (object.state) {
        default:
            if (typeof object.state === "number") {
                message.state = object.state;
                break;
            }
            break;
        case "PENDING":
        case 0:
            message.state = 0;
            break;
        case "COMPLETED":
        case 1:
            message.state = 1;
            break;
        case "RECEIVED":
        case 2:
            message.state = 2;
            break;
        case "CANCELLED":
        case 3:
            message.state = 3;
            break;
        case "ANY_STATE":
        case 4:
            message.state = 4;
            break;
        }
        if (object.totalPrice != null) {
            if (typeof object.totalPrice !== "object")
                throw TypeError(".OrderRecord.totalPrice: object expected");
            message.totalPrice = $root.Decimal.fromObject(object.totalPrice);
        }
        if (object.totalBenefit != null) {
            if (typeof object.totalBenefit !== "object")
                throw TypeError(".OrderRecord.totalBenefit: object expected");
            message.totalBenefit = $root.Decimal.fromObject(object.totalBenefit);
        }
        return message;
    };

    /**
     * Creates a plain object from an OrderRecord message. Also converts values to other types if specified.
     * @function toObject
     * @memberof OrderRecord
     * @static
     * @param {OrderRecord} message OrderRecord
     * @param {$protobuf.IConversionOptions} [options] Conversion options
     * @returns {Object.<string,*>} Plain object
     */
    OrderRecord.toObject = function toObject(message, options) {
        if (!options)
            options = {};
        var object = {};
        if (options.defaults) {
            object.orderKey = "";
            object.address = "";
            if ($util.Long) {
                var long = new $util.Long(0, 0, true);
                object.orderDate = options.longs === String ? long.toString() : options.longs === Number ? long.toNumber() : long;
            } else
                object.orderDate = options.longs === String ? "0" : 0;
            object.state = options.enums === String ? "PENDING" : 0;
            object.totalPrice = null;
            object.totalBenefit = null;
        }
        if (message.orderKey != null && message.hasOwnProperty("orderKey"))
            object.orderKey = message.orderKey;
        if (message.address != null && message.hasOwnProperty("address"))
            object.address = message.address;
        if (message.orderDate != null && message.hasOwnProperty("orderDate"))
            if (typeof message.orderDate === "number")
                object.orderDate = options.longs === String ? String(message.orderDate) : message.orderDate;
            else
                object.orderDate = options.longs === String ? $util.Long.prototype.toString.call(message.orderDate) : options.longs === Number ? new $util.LongBits(message.orderDate.low >>> 0, message.orderDate.high >>> 0).toNumber(true) : message.orderDate;
        if (message.state != null && message.hasOwnProperty("state"))
            object.state = options.enums === String ? $root.OrderState[message.state] === undefined ? message.state : $root.OrderState[message.state] : message.state;
        if (message.totalPrice != null && message.hasOwnProperty("totalPrice"))
            object.totalPrice = $root.Decimal.toObject(message.totalPrice, options);
        if (message.totalBenefit != null && message.hasOwnProperty("totalBenefit"))
            object.totalBenefit = $root.Decimal.toObject(message.totalBenefit, options);
        return object;
    };

    /**
     * Converts this OrderRecord to JSON.
     * @function toJSON
     * @memberof OrderRecord
     * @instance
     * @returns {Object.<string,*>} JSON object
     */
    OrderRecord.prototype.toJSON = function toJSON() {
        return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
    };

    /**
     * Gets the default type url for OrderRecord
     * @function getTypeUrl
     * @memberof OrderRecord
     * @static
     * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
     * @returns {string} The default type url
     */
    OrderRecord.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
        if (typeUrlPrefix === undefined) {
            typeUrlPrefix = "type.googleapis.com";
        }
        return typeUrlPrefix + "/OrderRecord";
    };

    return OrderRecord;
})();

$root.OrderRecordResponse = (function() {

    /**
     * Properties of an OrderRecordResponse.
     * @exports IOrderRecordResponse
     * @interface IOrderRecordResponse
     * @property {Array.<IOrderRecord>|null} [records] OrderRecordResponse records
     */

    /**
     * Constructs a new OrderRecordResponse.
     * @exports OrderRecordResponse
     * @classdesc Represents an OrderRecordResponse.
     * @implements IOrderRecordResponse
     * @constructor
     * @param {IOrderRecordResponse=} [properties] Properties to set
     */
    function OrderRecordResponse(properties) {
        this.records = [];
        if (properties)
            for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                if (properties[keys[i]] != null)
                    this[keys[i]] = properties[keys[i]];
    }

    /**
     * OrderRecordResponse records.
     * @member {Array.<IOrderRecord>} records
     * @memberof OrderRecordResponse
     * @instance
     */
    OrderRecordResponse.prototype.records = $util.emptyArray;

    /**
     * Creates a new OrderRecordResponse instance using the specified properties.
     * @function create
     * @memberof OrderRecordResponse
     * @static
     * @param {IOrderRecordResponse=} [properties] Properties to set
     * @returns {OrderRecordResponse} OrderRecordResponse instance
     */
    OrderRecordResponse.create = function create(properties) {
        return new OrderRecordResponse(properties);
    };

    /**
     * Encodes the specified OrderRecordResponse message. Does not implicitly {@link OrderRecordResponse.verify|verify} messages.
     * @function encode
     * @memberof OrderRecordResponse
     * @static
     * @param {IOrderRecordResponse} message OrderRecordResponse message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    OrderRecordResponse.encode = function encode(message, writer) {
        if (!writer)
            writer = $Writer.create();
        if (message.records != null && message.records.length)
            for (var i = 0; i < message.records.length; ++i)
                $root.OrderRecord.encode(message.records[i], writer.uint32(/* id 1, wireType 2 =*/10).fork()).ldelim();
        return writer;
    };

    /**
     * Encodes the specified OrderRecordResponse message, length delimited. Does not implicitly {@link OrderRecordResponse.verify|verify} messages.
     * @function encodeDelimited
     * @memberof OrderRecordResponse
     * @static
     * @param {IOrderRecordResponse} message OrderRecordResponse message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    OrderRecordResponse.encodeDelimited = function encodeDelimited(message, writer) {
        return this.encode(message, writer).ldelim();
    };

    /**
     * Decodes an OrderRecordResponse message from the specified reader or buffer.
     * @function decode
     * @memberof OrderRecordResponse
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @param {number} [length] Message length if known beforehand
     * @returns {OrderRecordResponse} OrderRecordResponse
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    OrderRecordResponse.decode = function decode(reader, length, error) {
        if (!(reader instanceof $Reader))
            reader = $Reader.create(reader);
        var end = length === undefined ? reader.len : reader.pos + length, message = new $root.OrderRecordResponse();
        while (reader.pos < end) {
            var tag = reader.uint32();
            if (tag === error)
                break;
            switch (tag >>> 3) {
            case 1: {
                    if (!(message.records && message.records.length))
                        message.records = [];
                    message.records.push($root.OrderRecord.decode(reader, reader.uint32()));
                    break;
                }
            default:
                reader.skipType(tag & 7);
                break;
            }
        }
        return message;
    };

    /**
     * Decodes an OrderRecordResponse message from the specified reader or buffer, length delimited.
     * @function decodeDelimited
     * @memberof OrderRecordResponse
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @returns {OrderRecordResponse} OrderRecordResponse
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    OrderRecordResponse.decodeDelimited = function decodeDelimited(reader) {
        if (!(reader instanceof $Reader))
            reader = new $Reader(reader);
        return this.decode(reader, reader.uint32());
    };

    /**
     * Verifies an OrderRecordResponse message.
     * @function verify
     * @memberof OrderRecordResponse
     * @static
     * @param {Object.<string,*>} message Plain object to verify
     * @returns {string|null} `null` if valid, otherwise the reason why it is not
     */
    OrderRecordResponse.verify = function verify(message) {
        if (typeof message !== "object" || message === null)
            return "object expected";
        if (message.records != null && message.hasOwnProperty("records")) {
            if (!Array.isArray(message.records))
                return "records: array expected";
            for (var i = 0; i < message.records.length; ++i) {
                var error = $root.OrderRecord.verify(message.records[i]);
                if (error)
                    return "records." + error;
            }
        }
        return null;
    };

    /**
     * Creates an OrderRecordResponse message from a plain object. Also converts values to their respective internal types.
     * @function fromObject
     * @memberof OrderRecordResponse
     * @static
     * @param {Object.<string,*>} object Plain object
     * @returns {OrderRecordResponse} OrderRecordResponse
     */
    OrderRecordResponse.fromObject = function fromObject(object) {
        if (object instanceof $root.OrderRecordResponse)
            return object;
        var message = new $root.OrderRecordResponse();
        if (object.records) {
            if (!Array.isArray(object.records))
                throw TypeError(".OrderRecordResponse.records: array expected");
            message.records = [];
            for (var i = 0; i < object.records.length; ++i) {
                if (typeof object.records[i] !== "object")
                    throw TypeError(".OrderRecordResponse.records: object expected");
                message.records[i] = $root.OrderRecord.fromObject(object.records[i]);
            }
        }
        return message;
    };

    /**
     * Creates a plain object from an OrderRecordResponse message. Also converts values to other types if specified.
     * @function toObject
     * @memberof OrderRecordResponse
     * @static
     * @param {OrderRecordResponse} message OrderRecordResponse
     * @param {$protobuf.IConversionOptions} [options] Conversion options
     * @returns {Object.<string,*>} Plain object
     */
    OrderRecordResponse.toObject = function toObject(message, options) {
        if (!options)
            options = {};
        var object = {};
        if (options.arrays || options.defaults)
            object.records = [];
        if (message.records && message.records.length) {
            object.records = [];
            for (var j = 0; j < message.records.length; ++j)
                object.records[j] = $root.OrderRecord.toObject(message.records[j], options);
        }
        return object;
    };

    /**
     * Converts this OrderRecordResponse to JSON.
     * @function toJSON
     * @memberof OrderRecordResponse
     * @instance
     * @returns {Object.<string,*>} JSON object
     */
    OrderRecordResponse.prototype.toJSON = function toJSON() {
        return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
    };

    /**
     * Gets the default type url for OrderRecordResponse
     * @function getTypeUrl
     * @memberof OrderRecordResponse
     * @static
     * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
     * @returns {string} The default type url
     */
    OrderRecordResponse.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
        if (typeUrlPrefix === undefined) {
            typeUrlPrefix = "type.googleapis.com";
        }
        return typeUrlPrefix + "/OrderRecordResponse";
    };

    return OrderRecordResponse;
})();

$root.OrderDetailInfo = (function() {

    /**
     * Properties of an OrderDetailInfo.
     * @exports IOrderDetailInfo
     * @interface IOrderDetailInfo
     * @property {string|null} [specName] OrderDetailInfo specName
     * @property {string|null} [commodityName] OrderDetailInfo commodityName
     * @property {number|null} [amount] OrderDetailInfo amount
     * @property {IDecimal|null} [actualPrice] OrderDetailInfo actualPrice
     */

    /**
     * Constructs a new OrderDetailInfo.
     * @exports OrderDetailInfo
     * @classdesc Represents an OrderDetailInfo.
     * @implements IOrderDetailInfo
     * @constructor
     * @param {IOrderDetailInfo=} [properties] Properties to set
     */
    function OrderDetailInfo(properties) {
        if (properties)
            for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                if (properties[keys[i]] != null)
                    this[keys[i]] = properties[keys[i]];
    }

    /**
     * OrderDetailInfo specName.
     * @member {string} specName
     * @memberof OrderDetailInfo
     * @instance
     */
    OrderDetailInfo.prototype.specName = "";

    /**
     * OrderDetailInfo commodityName.
     * @member {string} commodityName
     * @memberof OrderDetailInfo
     * @instance
     */
    OrderDetailInfo.prototype.commodityName = "";

    /**
     * OrderDetailInfo amount.
     * @member {number} amount
     * @memberof OrderDetailInfo
     * @instance
     */
    OrderDetailInfo.prototype.amount = 0;

    /**
     * OrderDetailInfo actualPrice.
     * @member {IDecimal|null|undefined} actualPrice
     * @memberof OrderDetailInfo
     * @instance
     */
    OrderDetailInfo.prototype.actualPrice = null;

    /**
     * Creates a new OrderDetailInfo instance using the specified properties.
     * @function create
     * @memberof OrderDetailInfo
     * @static
     * @param {IOrderDetailInfo=} [properties] Properties to set
     * @returns {OrderDetailInfo} OrderDetailInfo instance
     */
    OrderDetailInfo.create = function create(properties) {
        return new OrderDetailInfo(properties);
    };

    /**
     * Encodes the specified OrderDetailInfo message. Does not implicitly {@link OrderDetailInfo.verify|verify} messages.
     * @function encode
     * @memberof OrderDetailInfo
     * @static
     * @param {IOrderDetailInfo} message OrderDetailInfo message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    OrderDetailInfo.encode = function encode(message, writer) {
        if (!writer)
            writer = $Writer.create();
        if (message.specName != null && Object.hasOwnProperty.call(message, "specName"))
            writer.uint32(/* id 1, wireType 2 =*/10).string(message.specName);
        if (message.commodityName != null && Object.hasOwnProperty.call(message, "commodityName"))
            writer.uint32(/* id 2, wireType 2 =*/18).string(message.commodityName);
        if (message.amount != null && Object.hasOwnProperty.call(message, "amount"))
            writer.uint32(/* id 3, wireType 0 =*/24).uint32(message.amount);
        if (message.actualPrice != null && Object.hasOwnProperty.call(message, "actualPrice"))
            $root.Decimal.encode(message.actualPrice, writer.uint32(/* id 4, wireType 2 =*/34).fork()).ldelim();
        return writer;
    };

    /**
     * Encodes the specified OrderDetailInfo message, length delimited. Does not implicitly {@link OrderDetailInfo.verify|verify} messages.
     * @function encodeDelimited
     * @memberof OrderDetailInfo
     * @static
     * @param {IOrderDetailInfo} message OrderDetailInfo message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    OrderDetailInfo.encodeDelimited = function encodeDelimited(message, writer) {
        return this.encode(message, writer).ldelim();
    };

    /**
     * Decodes an OrderDetailInfo message from the specified reader or buffer.
     * @function decode
     * @memberof OrderDetailInfo
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @param {number} [length] Message length if known beforehand
     * @returns {OrderDetailInfo} OrderDetailInfo
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    OrderDetailInfo.decode = function decode(reader, length, error) {
        if (!(reader instanceof $Reader))
            reader = $Reader.create(reader);
        var end = length === undefined ? reader.len : reader.pos + length, message = new $root.OrderDetailInfo();
        while (reader.pos < end) {
            var tag = reader.uint32();
            if (tag === error)
                break;
            switch (tag >>> 3) {
            case 1: {
                    message.specName = reader.string();
                    break;
                }
            case 2: {
                    message.commodityName = reader.string();
                    break;
                }
            case 3: {
                    message.amount = reader.uint32();
                    break;
                }
            case 4: {
                    message.actualPrice = $root.Decimal.decode(reader, reader.uint32());
                    break;
                }
            default:
                reader.skipType(tag & 7);
                break;
            }
        }
        return message;
    };

    /**
     * Decodes an OrderDetailInfo message from the specified reader or buffer, length delimited.
     * @function decodeDelimited
     * @memberof OrderDetailInfo
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @returns {OrderDetailInfo} OrderDetailInfo
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    OrderDetailInfo.decodeDelimited = function decodeDelimited(reader) {
        if (!(reader instanceof $Reader))
            reader = new $Reader(reader);
        return this.decode(reader, reader.uint32());
    };

    /**
     * Verifies an OrderDetailInfo message.
     * @function verify
     * @memberof OrderDetailInfo
     * @static
     * @param {Object.<string,*>} message Plain object to verify
     * @returns {string|null} `null` if valid, otherwise the reason why it is not
     */
    OrderDetailInfo.verify = function verify(message) {
        if (typeof message !== "object" || message === null)
            return "object expected";
        if (message.specName != null && message.hasOwnProperty("specName"))
            if (!$util.isString(message.specName))
                return "specName: string expected";
        if (message.commodityName != null && message.hasOwnProperty("commodityName"))
            if (!$util.isString(message.commodityName))
                return "commodityName: string expected";
        if (message.amount != null && message.hasOwnProperty("amount"))
            if (!$util.isInteger(message.amount))
                return "amount: integer expected";
        if (message.actualPrice != null && message.hasOwnProperty("actualPrice")) {
            var error = $root.Decimal.verify(message.actualPrice);
            if (error)
                return "actualPrice." + error;
        }
        return null;
    };

    /**
     * Creates an OrderDetailInfo message from a plain object. Also converts values to their respective internal types.
     * @function fromObject
     * @memberof OrderDetailInfo
     * @static
     * @param {Object.<string,*>} object Plain object
     * @returns {OrderDetailInfo} OrderDetailInfo
     */
    OrderDetailInfo.fromObject = function fromObject(object) {
        if (object instanceof $root.OrderDetailInfo)
            return object;
        var message = new $root.OrderDetailInfo();
        if (object.specName != null)
            message.specName = String(object.specName);
        if (object.commodityName != null)
            message.commodityName = String(object.commodityName);
        if (object.amount != null)
            message.amount = object.amount >>> 0;
        if (object.actualPrice != null) {
            if (typeof object.actualPrice !== "object")
                throw TypeError(".OrderDetailInfo.actualPrice: object expected");
            message.actualPrice = $root.Decimal.fromObject(object.actualPrice);
        }
        return message;
    };

    /**
     * Creates a plain object from an OrderDetailInfo message. Also converts values to other types if specified.
     * @function toObject
     * @memberof OrderDetailInfo
     * @static
     * @param {OrderDetailInfo} message OrderDetailInfo
     * @param {$protobuf.IConversionOptions} [options] Conversion options
     * @returns {Object.<string,*>} Plain object
     */
    OrderDetailInfo.toObject = function toObject(message, options) {
        if (!options)
            options = {};
        var object = {};
        if (options.defaults) {
            object.specName = "";
            object.commodityName = "";
            object.amount = 0;
            object.actualPrice = null;
        }
        if (message.specName != null && message.hasOwnProperty("specName"))
            object.specName = message.specName;
        if (message.commodityName != null && message.hasOwnProperty("commodityName"))
            object.commodityName = message.commodityName;
        if (message.amount != null && message.hasOwnProperty("amount"))
            object.amount = message.amount;
        if (message.actualPrice != null && message.hasOwnProperty("actualPrice"))
            object.actualPrice = $root.Decimal.toObject(message.actualPrice, options);
        return object;
    };

    /**
     * Converts this OrderDetailInfo to JSON.
     * @function toJSON
     * @memberof OrderDetailInfo
     * @instance
     * @returns {Object.<string,*>} JSON object
     */
    OrderDetailInfo.prototype.toJSON = function toJSON() {
        return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
    };

    /**
     * Gets the default type url for OrderDetailInfo
     * @function getTypeUrl
     * @memberof OrderDetailInfo
     * @static
     * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
     * @returns {string} The default type url
     */
    OrderDetailInfo.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
        if (typeUrlPrefix === undefined) {
            typeUrlPrefix = "type.googleapis.com";
        }
        return typeUrlPrefix + "/OrderDetailInfo";
    };

    return OrderDetailInfo;
})();

$root.OrderDetailResponse = (function() {

    /**
     * Properties of an OrderDetailResponse.
     * @exports IOrderDetailResponse
     * @interface IOrderDetailResponse
     * @property {Array.<IOrderDetailInfo>|null} [details] OrderDetailResponse details
     */

    /**
     * Constructs a new OrderDetailResponse.
     * @exports OrderDetailResponse
     * @classdesc Represents an OrderDetailResponse.
     * @implements IOrderDetailResponse
     * @constructor
     * @param {IOrderDetailResponse=} [properties] Properties to set
     */
    function OrderDetailResponse(properties) {
        this.details = [];
        if (properties)
            for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                if (properties[keys[i]] != null)
                    this[keys[i]] = properties[keys[i]];
    }

    /**
     * OrderDetailResponse details.
     * @member {Array.<IOrderDetailInfo>} details
     * @memberof OrderDetailResponse
     * @instance
     */
    OrderDetailResponse.prototype.details = $util.emptyArray;

    /**
     * Creates a new OrderDetailResponse instance using the specified properties.
     * @function create
     * @memberof OrderDetailResponse
     * @static
     * @param {IOrderDetailResponse=} [properties] Properties to set
     * @returns {OrderDetailResponse} OrderDetailResponse instance
     */
    OrderDetailResponse.create = function create(properties) {
        return new OrderDetailResponse(properties);
    };

    /**
     * Encodes the specified OrderDetailResponse message. Does not implicitly {@link OrderDetailResponse.verify|verify} messages.
     * @function encode
     * @memberof OrderDetailResponse
     * @static
     * @param {IOrderDetailResponse} message OrderDetailResponse message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    OrderDetailResponse.encode = function encode(message, writer) {
        if (!writer)
            writer = $Writer.create();
        if (message.details != null && message.details.length)
            for (var i = 0; i < message.details.length; ++i)
                $root.OrderDetailInfo.encode(message.details[i], writer.uint32(/* id 1, wireType 2 =*/10).fork()).ldelim();
        return writer;
    };

    /**
     * Encodes the specified OrderDetailResponse message, length delimited. Does not implicitly {@link OrderDetailResponse.verify|verify} messages.
     * @function encodeDelimited
     * @memberof OrderDetailResponse
     * @static
     * @param {IOrderDetailResponse} message OrderDetailResponse message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    OrderDetailResponse.encodeDelimited = function encodeDelimited(message, writer) {
        return this.encode(message, writer).ldelim();
    };

    /**
     * Decodes an OrderDetailResponse message from the specified reader or buffer.
     * @function decode
     * @memberof OrderDetailResponse
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @param {number} [length] Message length if known beforehand
     * @returns {OrderDetailResponse} OrderDetailResponse
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    OrderDetailResponse.decode = function decode(reader, length, error) {
        if (!(reader instanceof $Reader))
            reader = $Reader.create(reader);
        var end = length === undefined ? reader.len : reader.pos + length, message = new $root.OrderDetailResponse();
        while (reader.pos < end) {
            var tag = reader.uint32();
            if (tag === error)
                break;
            switch (tag >>> 3) {
            case 1: {
                    if (!(message.details && message.details.length))
                        message.details = [];
                    message.details.push($root.OrderDetailInfo.decode(reader, reader.uint32()));
                    break;
                }
            default:
                reader.skipType(tag & 7);
                break;
            }
        }
        return message;
    };

    /**
     * Decodes an OrderDetailResponse message from the specified reader or buffer, length delimited.
     * @function decodeDelimited
     * @memberof OrderDetailResponse
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @returns {OrderDetailResponse} OrderDetailResponse
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    OrderDetailResponse.decodeDelimited = function decodeDelimited(reader) {
        if (!(reader instanceof $Reader))
            reader = new $Reader(reader);
        return this.decode(reader, reader.uint32());
    };

    /**
     * Verifies an OrderDetailResponse message.
     * @function verify
     * @memberof OrderDetailResponse
     * @static
     * @param {Object.<string,*>} message Plain object to verify
     * @returns {string|null} `null` if valid, otherwise the reason why it is not
     */
    OrderDetailResponse.verify = function verify(message) {
        if (typeof message !== "object" || message === null)
            return "object expected";
        if (message.details != null && message.hasOwnProperty("details")) {
            if (!Array.isArray(message.details))
                return "details: array expected";
            for (var i = 0; i < message.details.length; ++i) {
                var error = $root.OrderDetailInfo.verify(message.details[i]);
                if (error)
                    return "details." + error;
            }
        }
        return null;
    };

    /**
     * Creates an OrderDetailResponse message from a plain object. Also converts values to their respective internal types.
     * @function fromObject
     * @memberof OrderDetailResponse
     * @static
     * @param {Object.<string,*>} object Plain object
     * @returns {OrderDetailResponse} OrderDetailResponse
     */
    OrderDetailResponse.fromObject = function fromObject(object) {
        if (object instanceof $root.OrderDetailResponse)
            return object;
        var message = new $root.OrderDetailResponse();
        if (object.details) {
            if (!Array.isArray(object.details))
                throw TypeError(".OrderDetailResponse.details: array expected");
            message.details = [];
            for (var i = 0; i < object.details.length; ++i) {
                if (typeof object.details[i] !== "object")
                    throw TypeError(".OrderDetailResponse.details: object expected");
                message.details[i] = $root.OrderDetailInfo.fromObject(object.details[i]);
            }
        }
        return message;
    };

    /**
     * Creates a plain object from an OrderDetailResponse message. Also converts values to other types if specified.
     * @function toObject
     * @memberof OrderDetailResponse
     * @static
     * @param {OrderDetailResponse} message OrderDetailResponse
     * @param {$protobuf.IConversionOptions} [options] Conversion options
     * @returns {Object.<string,*>} Plain object
     */
    OrderDetailResponse.toObject = function toObject(message, options) {
        if (!options)
            options = {};
        var object = {};
        if (options.arrays || options.defaults)
            object.details = [];
        if (message.details && message.details.length) {
            object.details = [];
            for (var j = 0; j < message.details.length; ++j)
                object.details[j] = $root.OrderDetailInfo.toObject(message.details[j], options);
        }
        return object;
    };

    /**
     * Converts this OrderDetailResponse to JSON.
     * @function toJSON
     * @memberof OrderDetailResponse
     * @instance
     * @returns {Object.<string,*>} JSON object
     */
    OrderDetailResponse.prototype.toJSON = function toJSON() {
        return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
    };

    /**
     * Gets the default type url for OrderDetailResponse
     * @function getTypeUrl
     * @memberof OrderDetailResponse
     * @static
     * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
     * @returns {string} The default type url
     */
    OrderDetailResponse.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
        if (typeUrlPrefix === undefined) {
            typeUrlPrefix = "type.googleapis.com";
        }
        return typeUrlPrefix + "/OrderDetailResponse";
    };

    return OrderDetailResponse;
})();

$root.OrderDetailRecord = (function() {

    /**
     * Properties of an OrderDetailRecord.
     * @exports IOrderDetailRecord
     * @interface IOrderDetailRecord
     * @property {string|null} [specName] OrderDetailRecord specName
     * @property {string|null} [commodityName] OrderDetailRecord commodityName
     * @property {number|null} [amount] OrderDetailRecord amount
     * @property {IDecimal|null} [actualPrice] OrderDetailRecord actualPrice
     * @property {IDecimal|null} [benefit] OrderDetailRecord benefit
     */

    /**
     * Constructs a new OrderDetailRecord.
     * @exports OrderDetailRecord
     * @classdesc Represents an OrderDetailRecord.
     * @implements IOrderDetailRecord
     * @constructor
     * @param {IOrderDetailRecord=} [properties] Properties to set
     */
    function OrderDetailRecord(properties) {
        if (properties)
            for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                if (properties[keys[i]] != null)
                    this[keys[i]] = properties[keys[i]];
    }

    /**
     * OrderDetailRecord specName.
     * @member {string} specName
     * @memberof OrderDetailRecord
     * @instance
     */
    OrderDetailRecord.prototype.specName = "";

    /**
     * OrderDetailRecord commodityName.
     * @member {string} commodityName
     * @memberof OrderDetailRecord
     * @instance
     */
    OrderDetailRecord.prototype.commodityName = "";

    /**
     * OrderDetailRecord amount.
     * @member {number} amount
     * @memberof OrderDetailRecord
     * @instance
     */
    OrderDetailRecord.prototype.amount = 0;

    /**
     * OrderDetailRecord actualPrice.
     * @member {IDecimal|null|undefined} actualPrice
     * @memberof OrderDetailRecord
     * @instance
     */
    OrderDetailRecord.prototype.actualPrice = null;

    /**
     * OrderDetailRecord benefit.
     * @member {IDecimal|null|undefined} benefit
     * @memberof OrderDetailRecord
     * @instance
     */
    OrderDetailRecord.prototype.benefit = null;

    /**
     * Creates a new OrderDetailRecord instance using the specified properties.
     * @function create
     * @memberof OrderDetailRecord
     * @static
     * @param {IOrderDetailRecord=} [properties] Properties to set
     * @returns {OrderDetailRecord} OrderDetailRecord instance
     */
    OrderDetailRecord.create = function create(properties) {
        return new OrderDetailRecord(properties);
    };

    /**
     * Encodes the specified OrderDetailRecord message. Does not implicitly {@link OrderDetailRecord.verify|verify} messages.
     * @function encode
     * @memberof OrderDetailRecord
     * @static
     * @param {IOrderDetailRecord} message OrderDetailRecord message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    OrderDetailRecord.encode = function encode(message, writer) {
        if (!writer)
            writer = $Writer.create();
        if (message.specName != null && Object.hasOwnProperty.call(message, "specName"))
            writer.uint32(/* id 1, wireType 2 =*/10).string(message.specName);
        if (message.commodityName != null && Object.hasOwnProperty.call(message, "commodityName"))
            writer.uint32(/* id 2, wireType 2 =*/18).string(message.commodityName);
        if (message.amount != null && Object.hasOwnProperty.call(message, "amount"))
            writer.uint32(/* id 3, wireType 0 =*/24).uint32(message.amount);
        if (message.actualPrice != null && Object.hasOwnProperty.call(message, "actualPrice"))
            $root.Decimal.encode(message.actualPrice, writer.uint32(/* id 4, wireType 2 =*/34).fork()).ldelim();
        if (message.benefit != null && Object.hasOwnProperty.call(message, "benefit"))
            $root.Decimal.encode(message.benefit, writer.uint32(/* id 5, wireType 2 =*/42).fork()).ldelim();
        return writer;
    };

    /**
     * Encodes the specified OrderDetailRecord message, length delimited. Does not implicitly {@link OrderDetailRecord.verify|verify} messages.
     * @function encodeDelimited
     * @memberof OrderDetailRecord
     * @static
     * @param {IOrderDetailRecord} message OrderDetailRecord message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    OrderDetailRecord.encodeDelimited = function encodeDelimited(message, writer) {
        return this.encode(message, writer).ldelim();
    };

    /**
     * Decodes an OrderDetailRecord message from the specified reader or buffer.
     * @function decode
     * @memberof OrderDetailRecord
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @param {number} [length] Message length if known beforehand
     * @returns {OrderDetailRecord} OrderDetailRecord
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    OrderDetailRecord.decode = function decode(reader, length, error) {
        if (!(reader instanceof $Reader))
            reader = $Reader.create(reader);
        var end = length === undefined ? reader.len : reader.pos + length, message = new $root.OrderDetailRecord();
        while (reader.pos < end) {
            var tag = reader.uint32();
            if (tag === error)
                break;
            switch (tag >>> 3) {
            case 1: {
                    message.specName = reader.string();
                    break;
                }
            case 2: {
                    message.commodityName = reader.string();
                    break;
                }
            case 3: {
                    message.amount = reader.uint32();
                    break;
                }
            case 4: {
                    message.actualPrice = $root.Decimal.decode(reader, reader.uint32());
                    break;
                }
            case 5: {
                    message.benefit = $root.Decimal.decode(reader, reader.uint32());
                    break;
                }
            default:
                reader.skipType(tag & 7);
                break;
            }
        }
        return message;
    };

    /**
     * Decodes an OrderDetailRecord message from the specified reader or buffer, length delimited.
     * @function decodeDelimited
     * @memberof OrderDetailRecord
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @returns {OrderDetailRecord} OrderDetailRecord
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    OrderDetailRecord.decodeDelimited = function decodeDelimited(reader) {
        if (!(reader instanceof $Reader))
            reader = new $Reader(reader);
        return this.decode(reader, reader.uint32());
    };

    /**
     * Verifies an OrderDetailRecord message.
     * @function verify
     * @memberof OrderDetailRecord
     * @static
     * @param {Object.<string,*>} message Plain object to verify
     * @returns {string|null} `null` if valid, otherwise the reason why it is not
     */
    OrderDetailRecord.verify = function verify(message) {
        if (typeof message !== "object" || message === null)
            return "object expected";
        if (message.specName != null && message.hasOwnProperty("specName"))
            if (!$util.isString(message.specName))
                return "specName: string expected";
        if (message.commodityName != null && message.hasOwnProperty("commodityName"))
            if (!$util.isString(message.commodityName))
                return "commodityName: string expected";
        if (message.amount != null && message.hasOwnProperty("amount"))
            if (!$util.isInteger(message.amount))
                return "amount: integer expected";
        if (message.actualPrice != null && message.hasOwnProperty("actualPrice")) {
            var error = $root.Decimal.verify(message.actualPrice);
            if (error)
                return "actualPrice." + error;
        }
        if (message.benefit != null && message.hasOwnProperty("benefit")) {
            var error = $root.Decimal.verify(message.benefit);
            if (error)
                return "benefit." + error;
        }
        return null;
    };

    /**
     * Creates an OrderDetailRecord message from a plain object. Also converts values to their respective internal types.
     * @function fromObject
     * @memberof OrderDetailRecord
     * @static
     * @param {Object.<string,*>} object Plain object
     * @returns {OrderDetailRecord} OrderDetailRecord
     */
    OrderDetailRecord.fromObject = function fromObject(object) {
        if (object instanceof $root.OrderDetailRecord)
            return object;
        var message = new $root.OrderDetailRecord();
        if (object.specName != null)
            message.specName = String(object.specName);
        if (object.commodityName != null)
            message.commodityName = String(object.commodityName);
        if (object.amount != null)
            message.amount = object.amount >>> 0;
        if (object.actualPrice != null) {
            if (typeof object.actualPrice !== "object")
                throw TypeError(".OrderDetailRecord.actualPrice: object expected");
            message.actualPrice = $root.Decimal.fromObject(object.actualPrice);
        }
        if (object.benefit != null) {
            if (typeof object.benefit !== "object")
                throw TypeError(".OrderDetailRecord.benefit: object expected");
            message.benefit = $root.Decimal.fromObject(object.benefit);
        }
        return message;
    };

    /**
     * Creates a plain object from an OrderDetailRecord message. Also converts values to other types if specified.
     * @function toObject
     * @memberof OrderDetailRecord
     * @static
     * @param {OrderDetailRecord} message OrderDetailRecord
     * @param {$protobuf.IConversionOptions} [options] Conversion options
     * @returns {Object.<string,*>} Plain object
     */
    OrderDetailRecord.toObject = function toObject(message, options) {
        if (!options)
            options = {};
        var object = {};
        if (options.defaults) {
            object.specName = "";
            object.commodityName = "";
            object.amount = 0;
            object.actualPrice = null;
            object.benefit = null;
        }
        if (message.specName != null && message.hasOwnProperty("specName"))
            object.specName = message.specName;
        if (message.commodityName != null && message.hasOwnProperty("commodityName"))
            object.commodityName = message.commodityName;
        if (message.amount != null && message.hasOwnProperty("amount"))
            object.amount = message.amount;
        if (message.actualPrice != null && message.hasOwnProperty("actualPrice"))
            object.actualPrice = $root.Decimal.toObject(message.actualPrice, options);
        if (message.benefit != null && message.hasOwnProperty("benefit"))
            object.benefit = $root.Decimal.toObject(message.benefit, options);
        return object;
    };

    /**
     * Converts this OrderDetailRecord to JSON.
     * @function toJSON
     * @memberof OrderDetailRecord
     * @instance
     * @returns {Object.<string,*>} JSON object
     */
    OrderDetailRecord.prototype.toJSON = function toJSON() {
        return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
    };

    /**
     * Gets the default type url for OrderDetailRecord
     * @function getTypeUrl
     * @memberof OrderDetailRecord
     * @static
     * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
     * @returns {string} The default type url
     */
    OrderDetailRecord.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
        if (typeUrlPrefix === undefined) {
            typeUrlPrefix = "type.googleapis.com";
        }
        return typeUrlPrefix + "/OrderDetailRecord";
    };

    return OrderDetailRecord;
})();

$root.OrderDetailRecordResponse = (function() {

    /**
     * Properties of an OrderDetailRecordResponse.
     * @exports IOrderDetailRecordResponse
     * @interface IOrderDetailRecordResponse
     * @property {string|null} [userDetail] OrderDetailRecordResponse userDetail
     * @property {string|null} [nickName] OrderDetailRecordResponse nickName
     * @property {Array.<IOrderDetailRecord>|null} [records] OrderDetailRecordResponse records
     */

    /**
     * Constructs a new OrderDetailRecordResponse.
     * @exports OrderDetailRecordResponse
     * @classdesc Represents an OrderDetailRecordResponse.
     * @implements IOrderDetailRecordResponse
     * @constructor
     * @param {IOrderDetailRecordResponse=} [properties] Properties to set
     */
    function OrderDetailRecordResponse(properties) {
        this.records = [];
        if (properties)
            for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                if (properties[keys[i]] != null)
                    this[keys[i]] = properties[keys[i]];
    }

    /**
     * OrderDetailRecordResponse userDetail.
     * @member {string} userDetail
     * @memberof OrderDetailRecordResponse
     * @instance
     */
    OrderDetailRecordResponse.prototype.userDetail = "";

    /**
     * OrderDetailRecordResponse nickName.
     * @member {string} nickName
     * @memberof OrderDetailRecordResponse
     * @instance
     */
    OrderDetailRecordResponse.prototype.nickName = "";

    /**
     * OrderDetailRecordResponse records.
     * @member {Array.<IOrderDetailRecord>} records
     * @memberof OrderDetailRecordResponse
     * @instance
     */
    OrderDetailRecordResponse.prototype.records = $util.emptyArray;

    /**
     * Creates a new OrderDetailRecordResponse instance using the specified properties.
     * @function create
     * @memberof OrderDetailRecordResponse
     * @static
     * @param {IOrderDetailRecordResponse=} [properties] Properties to set
     * @returns {OrderDetailRecordResponse} OrderDetailRecordResponse instance
     */
    OrderDetailRecordResponse.create = function create(properties) {
        return new OrderDetailRecordResponse(properties);
    };

    /**
     * Encodes the specified OrderDetailRecordResponse message. Does not implicitly {@link OrderDetailRecordResponse.verify|verify} messages.
     * @function encode
     * @memberof OrderDetailRecordResponse
     * @static
     * @param {IOrderDetailRecordResponse} message OrderDetailRecordResponse message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    OrderDetailRecordResponse.encode = function encode(message, writer) {
        if (!writer)
            writer = $Writer.create();
        if (message.userDetail != null && Object.hasOwnProperty.call(message, "userDetail"))
            writer.uint32(/* id 1, wireType 2 =*/10).string(message.userDetail);
        if (message.nickName != null && Object.hasOwnProperty.call(message, "nickName"))
            writer.uint32(/* id 2, wireType 2 =*/18).string(message.nickName);
        if (message.records != null && message.records.length)
            for (var i = 0; i < message.records.length; ++i)
                $root.OrderDetailRecord.encode(message.records[i], writer.uint32(/* id 3, wireType 2 =*/26).fork()).ldelim();
        return writer;
    };

    /**
     * Encodes the specified OrderDetailRecordResponse message, length delimited. Does not implicitly {@link OrderDetailRecordResponse.verify|verify} messages.
     * @function encodeDelimited
     * @memberof OrderDetailRecordResponse
     * @static
     * @param {IOrderDetailRecordResponse} message OrderDetailRecordResponse message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    OrderDetailRecordResponse.encodeDelimited = function encodeDelimited(message, writer) {
        return this.encode(message, writer).ldelim();
    };

    /**
     * Decodes an OrderDetailRecordResponse message from the specified reader or buffer.
     * @function decode
     * @memberof OrderDetailRecordResponse
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @param {number} [length] Message length if known beforehand
     * @returns {OrderDetailRecordResponse} OrderDetailRecordResponse
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    OrderDetailRecordResponse.decode = function decode(reader, length, error) {
        if (!(reader instanceof $Reader))
            reader = $Reader.create(reader);
        var end = length === undefined ? reader.len : reader.pos + length, message = new $root.OrderDetailRecordResponse();
        while (reader.pos < end) {
            var tag = reader.uint32();
            if (tag === error)
                break;
            switch (tag >>> 3) {
            case 1: {
                    message.userDetail = reader.string();
                    break;
                }
            case 2: {
                    message.nickName = reader.string();
                    break;
                }
            case 3: {
                    if (!(message.records && message.records.length))
                        message.records = [];
                    message.records.push($root.OrderDetailRecord.decode(reader, reader.uint32()));
                    break;
                }
            default:
                reader.skipType(tag & 7);
                break;
            }
        }
        return message;
    };

    /**
     * Decodes an OrderDetailRecordResponse message from the specified reader or buffer, length delimited.
     * @function decodeDelimited
     * @memberof OrderDetailRecordResponse
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @returns {OrderDetailRecordResponse} OrderDetailRecordResponse
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    OrderDetailRecordResponse.decodeDelimited = function decodeDelimited(reader) {
        if (!(reader instanceof $Reader))
            reader = new $Reader(reader);
        return this.decode(reader, reader.uint32());
    };

    /**
     * Verifies an OrderDetailRecordResponse message.
     * @function verify
     * @memberof OrderDetailRecordResponse
     * @static
     * @param {Object.<string,*>} message Plain object to verify
     * @returns {string|null} `null` if valid, otherwise the reason why it is not
     */
    OrderDetailRecordResponse.verify = function verify(message) {
        if (typeof message !== "object" || message === null)
            return "object expected";
        if (message.userDetail != null && message.hasOwnProperty("userDetail"))
            if (!$util.isString(message.userDetail))
                return "userDetail: string expected";
        if (message.nickName != null && message.hasOwnProperty("nickName"))
            if (!$util.isString(message.nickName))
                return "nickName: string expected";
        if (message.records != null && message.hasOwnProperty("records")) {
            if (!Array.isArray(message.records))
                return "records: array expected";
            for (var i = 0; i < message.records.length; ++i) {
                var error = $root.OrderDetailRecord.verify(message.records[i]);
                if (error)
                    return "records." + error;
            }
        }
        return null;
    };

    /**
     * Creates an OrderDetailRecordResponse message from a plain object. Also converts values to their respective internal types.
     * @function fromObject
     * @memberof OrderDetailRecordResponse
     * @static
     * @param {Object.<string,*>} object Plain object
     * @returns {OrderDetailRecordResponse} OrderDetailRecordResponse
     */
    OrderDetailRecordResponse.fromObject = function fromObject(object) {
        if (object instanceof $root.OrderDetailRecordResponse)
            return object;
        var message = new $root.OrderDetailRecordResponse();
        if (object.userDetail != null)
            message.userDetail = String(object.userDetail);
        if (object.nickName != null)
            message.nickName = String(object.nickName);
        if (object.records) {
            if (!Array.isArray(object.records))
                throw TypeError(".OrderDetailRecordResponse.records: array expected");
            message.records = [];
            for (var i = 0; i < object.records.length; ++i) {
                if (typeof object.records[i] !== "object")
                    throw TypeError(".OrderDetailRecordResponse.records: object expected");
                message.records[i] = $root.OrderDetailRecord.fromObject(object.records[i]);
            }
        }
        return message;
    };

    /**
     * Creates a plain object from an OrderDetailRecordResponse message. Also converts values to other types if specified.
     * @function toObject
     * @memberof OrderDetailRecordResponse
     * @static
     * @param {OrderDetailRecordResponse} message OrderDetailRecordResponse
     * @param {$protobuf.IConversionOptions} [options] Conversion options
     * @returns {Object.<string,*>} Plain object
     */
    OrderDetailRecordResponse.toObject = function toObject(message, options) {
        if (!options)
            options = {};
        var object = {};
        if (options.arrays || options.defaults)
            object.records = [];
        if (options.defaults) {
            object.userDetail = "";
            object.nickName = "";
        }
        if (message.userDetail != null && message.hasOwnProperty("userDetail"))
            object.userDetail = message.userDetail;
        if (message.nickName != null && message.hasOwnProperty("nickName"))
            object.nickName = message.nickName;
        if (message.records && message.records.length) {
            object.records = [];
            for (var j = 0; j < message.records.length; ++j)
                object.records[j] = $root.OrderDetailRecord.toObject(message.records[j], options);
        }
        return object;
    };

    /**
     * Converts this OrderDetailRecordResponse to JSON.
     * @function toJSON
     * @memberof OrderDetailRecordResponse
     * @instance
     * @returns {Object.<string,*>} JSON object
     */
    OrderDetailRecordResponse.prototype.toJSON = function toJSON() {
        return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
    };

    /**
     * Gets the default type url for OrderDetailRecordResponse
     * @function getTypeUrl
     * @memberof OrderDetailRecordResponse
     * @static
     * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
     * @returns {string} The default type url
     */
    OrderDetailRecordResponse.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
        if (typeUrlPrefix === undefined) {
            typeUrlPrefix = "type.googleapis.com";
        }
        return typeUrlPrefix + "/OrderDetailRecordResponse";
    };

    return OrderDetailRecordResponse;
})();

$root.PromotionItemsRequest = (function() {

    /**
     * Properties of a PromotionItemsRequest.
     * @exports IPromotionItemsRequest
     * @interface IPromotionItemsRequest
     * @property {string|null} [promotionKey] PromotionItemsRequest promotionKey
     * @property {number|null} [offset] PromotionItemsRequest offset
     * @property {number|null} [amount] PromotionItemsRequest amount
     */

    /**
     * Constructs a new PromotionItemsRequest.
     * @exports PromotionItemsRequest
     * @classdesc Represents a PromotionItemsRequest.
     * @implements IPromotionItemsRequest
     * @constructor
     * @param {IPromotionItemsRequest=} [properties] Properties to set
     */
    function PromotionItemsRequest(properties) {
        if (properties)
            for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                if (properties[keys[i]] != null)
                    this[keys[i]] = properties[keys[i]];
    }

    /**
     * PromotionItemsRequest promotionKey.
     * @member {string} promotionKey
     * @memberof PromotionItemsRequest
     * @instance
     */
    PromotionItemsRequest.prototype.promotionKey = "";

    /**
     * PromotionItemsRequest offset.
     * @member {number} offset
     * @memberof PromotionItemsRequest
     * @instance
     */
    PromotionItemsRequest.prototype.offset = 0;

    /**
     * PromotionItemsRequest amount.
     * @member {number} amount
     * @memberof PromotionItemsRequest
     * @instance
     */
    PromotionItemsRequest.prototype.amount = 0;

    /**
     * Creates a new PromotionItemsRequest instance using the specified properties.
     * @function create
     * @memberof PromotionItemsRequest
     * @static
     * @param {IPromotionItemsRequest=} [properties] Properties to set
     * @returns {PromotionItemsRequest} PromotionItemsRequest instance
     */
    PromotionItemsRequest.create = function create(properties) {
        return new PromotionItemsRequest(properties);
    };

    /**
     * Encodes the specified PromotionItemsRequest message. Does not implicitly {@link PromotionItemsRequest.verify|verify} messages.
     * @function encode
     * @memberof PromotionItemsRequest
     * @static
     * @param {IPromotionItemsRequest} message PromotionItemsRequest message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    PromotionItemsRequest.encode = function encode(message, writer) {
        if (!writer)
            writer = $Writer.create();
        if (message.promotionKey != null && Object.hasOwnProperty.call(message, "promotionKey"))
            writer.uint32(/* id 1, wireType 2 =*/10).string(message.promotionKey);
        if (message.offset != null && Object.hasOwnProperty.call(message, "offset"))
            writer.uint32(/* id 2, wireType 0 =*/16).uint32(message.offset);
        if (message.amount != null && Object.hasOwnProperty.call(message, "amount"))
            writer.uint32(/* id 3, wireType 0 =*/24).uint32(message.amount);
        return writer;
    };

    /**
     * Encodes the specified PromotionItemsRequest message, length delimited. Does not implicitly {@link PromotionItemsRequest.verify|verify} messages.
     * @function encodeDelimited
     * @memberof PromotionItemsRequest
     * @static
     * @param {IPromotionItemsRequest} message PromotionItemsRequest message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    PromotionItemsRequest.encodeDelimited = function encodeDelimited(message, writer) {
        return this.encode(message, writer).ldelim();
    };

    /**
     * Decodes a PromotionItemsRequest message from the specified reader or buffer.
     * @function decode
     * @memberof PromotionItemsRequest
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @param {number} [length] Message length if known beforehand
     * @returns {PromotionItemsRequest} PromotionItemsRequest
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    PromotionItemsRequest.decode = function decode(reader, length, error) {
        if (!(reader instanceof $Reader))
            reader = $Reader.create(reader);
        var end = length === undefined ? reader.len : reader.pos + length, message = new $root.PromotionItemsRequest();
        while (reader.pos < end) {
            var tag = reader.uint32();
            if (tag === error)
                break;
            switch (tag >>> 3) {
            case 1: {
                    message.promotionKey = reader.string();
                    break;
                }
            case 2: {
                    message.offset = reader.uint32();
                    break;
                }
            case 3: {
                    message.amount = reader.uint32();
                    break;
                }
            default:
                reader.skipType(tag & 7);
                break;
            }
        }
        return message;
    };

    /**
     * Decodes a PromotionItemsRequest message from the specified reader or buffer, length delimited.
     * @function decodeDelimited
     * @memberof PromotionItemsRequest
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @returns {PromotionItemsRequest} PromotionItemsRequest
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    PromotionItemsRequest.decodeDelimited = function decodeDelimited(reader) {
        if (!(reader instanceof $Reader))
            reader = new $Reader(reader);
        return this.decode(reader, reader.uint32());
    };

    /**
     * Verifies a PromotionItemsRequest message.
     * @function verify
     * @memberof PromotionItemsRequest
     * @static
     * @param {Object.<string,*>} message Plain object to verify
     * @returns {string|null} `null` if valid, otherwise the reason why it is not
     */
    PromotionItemsRequest.verify = function verify(message) {
        if (typeof message !== "object" || message === null)
            return "object expected";
        if (message.promotionKey != null && message.hasOwnProperty("promotionKey"))
            if (!$util.isString(message.promotionKey))
                return "promotionKey: string expected";
        if (message.offset != null && message.hasOwnProperty("offset"))
            if (!$util.isInteger(message.offset))
                return "offset: integer expected";
        if (message.amount != null && message.hasOwnProperty("amount"))
            if (!$util.isInteger(message.amount))
                return "amount: integer expected";
        return null;
    };

    /**
     * Creates a PromotionItemsRequest message from a plain object. Also converts values to their respective internal types.
     * @function fromObject
     * @memberof PromotionItemsRequest
     * @static
     * @param {Object.<string,*>} object Plain object
     * @returns {PromotionItemsRequest} PromotionItemsRequest
     */
    PromotionItemsRequest.fromObject = function fromObject(object) {
        if (object instanceof $root.PromotionItemsRequest)
            return object;
        var message = new $root.PromotionItemsRequest();
        if (object.promotionKey != null)
            message.promotionKey = String(object.promotionKey);
        if (object.offset != null)
            message.offset = object.offset >>> 0;
        if (object.amount != null)
            message.amount = object.amount >>> 0;
        return message;
    };

    /**
     * Creates a plain object from a PromotionItemsRequest message. Also converts values to other types if specified.
     * @function toObject
     * @memberof PromotionItemsRequest
     * @static
     * @param {PromotionItemsRequest} message PromotionItemsRequest
     * @param {$protobuf.IConversionOptions} [options] Conversion options
     * @returns {Object.<string,*>} Plain object
     */
    PromotionItemsRequest.toObject = function toObject(message, options) {
        if (!options)
            options = {};
        var object = {};
        if (options.defaults) {
            object.promotionKey = "";
            object.offset = 0;
            object.amount = 0;
        }
        if (message.promotionKey != null && message.hasOwnProperty("promotionKey"))
            object.promotionKey = message.promotionKey;
        if (message.offset != null && message.hasOwnProperty("offset"))
            object.offset = message.offset;
        if (message.amount != null && message.hasOwnProperty("amount"))
            object.amount = message.amount;
        return object;
    };

    /**
     * Converts this PromotionItemsRequest to JSON.
     * @function toJSON
     * @memberof PromotionItemsRequest
     * @instance
     * @returns {Object.<string,*>} JSON object
     */
    PromotionItemsRequest.prototype.toJSON = function toJSON() {
        return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
    };

    /**
     * Gets the default type url for PromotionItemsRequest
     * @function getTypeUrl
     * @memberof PromotionItemsRequest
     * @static
     * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
     * @returns {string} The default type url
     */
    PromotionItemsRequest.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
        if (typeUrlPrefix === undefined) {
            typeUrlPrefix = "type.googleapis.com";
        }
        return typeUrlPrefix + "/PromotionItemsRequest";
    };

    return PromotionItemsRequest;
})();

$root.PromotionBriefInfo = (function() {

    /**
     * Properties of a PromotionBriefInfo.
     * @exports IPromotionBriefInfo
     * @interface IPromotionBriefInfo
     * @property {string|null} [promotionKey] PromotionBriefInfo promotionKey
     * @property {string|null} [promotionName] PromotionBriefInfo promotionName
     * @property {string|null} [bannerURI] PromotionBriefInfo bannerURI
     * @property {number|Long|null} [dueTime] PromotionBriefInfo dueTime
     */

    /**
     * Constructs a new PromotionBriefInfo.
     * @exports PromotionBriefInfo
     * @classdesc Represents a PromotionBriefInfo.
     * @implements IPromotionBriefInfo
     * @constructor
     * @param {IPromotionBriefInfo=} [properties] Properties to set
     */
    function PromotionBriefInfo(properties) {
        if (properties)
            for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                if (properties[keys[i]] != null)
                    this[keys[i]] = properties[keys[i]];
    }

    /**
     * PromotionBriefInfo promotionKey.
     * @member {string} promotionKey
     * @memberof PromotionBriefInfo
     * @instance
     */
    PromotionBriefInfo.prototype.promotionKey = "";

    /**
     * PromotionBriefInfo promotionName.
     * @member {string} promotionName
     * @memberof PromotionBriefInfo
     * @instance
     */
    PromotionBriefInfo.prototype.promotionName = "";

    /**
     * PromotionBriefInfo bannerURI.
     * @member {string} bannerURI
     * @memberof PromotionBriefInfo
     * @instance
     */
    PromotionBriefInfo.prototype.bannerURI = "";

    /**
     * PromotionBriefInfo dueTime.
     * @member {number|Long} dueTime
     * @memberof PromotionBriefInfo
     * @instance
     */
    PromotionBriefInfo.prototype.dueTime = $util.Long ? $util.Long.fromBits(0,0,true) : 0;

    /**
     * Creates a new PromotionBriefInfo instance using the specified properties.
     * @function create
     * @memberof PromotionBriefInfo
     * @static
     * @param {IPromotionBriefInfo=} [properties] Properties to set
     * @returns {PromotionBriefInfo} PromotionBriefInfo instance
     */
    PromotionBriefInfo.create = function create(properties) {
        return new PromotionBriefInfo(properties);
    };

    /**
     * Encodes the specified PromotionBriefInfo message. Does not implicitly {@link PromotionBriefInfo.verify|verify} messages.
     * @function encode
     * @memberof PromotionBriefInfo
     * @static
     * @param {IPromotionBriefInfo} message PromotionBriefInfo message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    PromotionBriefInfo.encode = function encode(message, writer) {
        if (!writer)
            writer = $Writer.create();
        if (message.promotionKey != null && Object.hasOwnProperty.call(message, "promotionKey"))
            writer.uint32(/* id 1, wireType 2 =*/10).string(message.promotionKey);
        if (message.promotionName != null && Object.hasOwnProperty.call(message, "promotionName"))
            writer.uint32(/* id 2, wireType 2 =*/18).string(message.promotionName);
        if (message.bannerURI != null && Object.hasOwnProperty.call(message, "bannerURI"))
            writer.uint32(/* id 3, wireType 2 =*/26).string(message.bannerURI);
        if (message.dueTime != null && Object.hasOwnProperty.call(message, "dueTime"))
            writer.uint32(/* id 4, wireType 0 =*/32).uint64(message.dueTime);
        return writer;
    };

    /**
     * Encodes the specified PromotionBriefInfo message, length delimited. Does not implicitly {@link PromotionBriefInfo.verify|verify} messages.
     * @function encodeDelimited
     * @memberof PromotionBriefInfo
     * @static
     * @param {IPromotionBriefInfo} message PromotionBriefInfo message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    PromotionBriefInfo.encodeDelimited = function encodeDelimited(message, writer) {
        return this.encode(message, writer).ldelim();
    };

    /**
     * Decodes a PromotionBriefInfo message from the specified reader or buffer.
     * @function decode
     * @memberof PromotionBriefInfo
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @param {number} [length] Message length if known beforehand
     * @returns {PromotionBriefInfo} PromotionBriefInfo
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    PromotionBriefInfo.decode = function decode(reader, length, error) {
        if (!(reader instanceof $Reader))
            reader = $Reader.create(reader);
        var end = length === undefined ? reader.len : reader.pos + length, message = new $root.PromotionBriefInfo();
        while (reader.pos < end) {
            var tag = reader.uint32();
            if (tag === error)
                break;
            switch (tag >>> 3) {
            case 1: {
                    message.promotionKey = reader.string();
                    break;
                }
            case 2: {
                    message.promotionName = reader.string();
                    break;
                }
            case 3: {
                    message.bannerURI = reader.string();
                    break;
                }
            case 4: {
                    message.dueTime = reader.uint64();
                    break;
                }
            default:
                reader.skipType(tag & 7);
                break;
            }
        }
        return message;
    };

    /**
     * Decodes a PromotionBriefInfo message from the specified reader or buffer, length delimited.
     * @function decodeDelimited
     * @memberof PromotionBriefInfo
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @returns {PromotionBriefInfo} PromotionBriefInfo
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    PromotionBriefInfo.decodeDelimited = function decodeDelimited(reader) {
        if (!(reader instanceof $Reader))
            reader = new $Reader(reader);
        return this.decode(reader, reader.uint32());
    };

    /**
     * Verifies a PromotionBriefInfo message.
     * @function verify
     * @memberof PromotionBriefInfo
     * @static
     * @param {Object.<string,*>} message Plain object to verify
     * @returns {string|null} `null` if valid, otherwise the reason why it is not
     */
    PromotionBriefInfo.verify = function verify(message) {
        if (typeof message !== "object" || message === null)
            return "object expected";
        if (message.promotionKey != null && message.hasOwnProperty("promotionKey"))
            if (!$util.isString(message.promotionKey))
                return "promotionKey: string expected";
        if (message.promotionName != null && message.hasOwnProperty("promotionName"))
            if (!$util.isString(message.promotionName))
                return "promotionName: string expected";
        if (message.bannerURI != null && message.hasOwnProperty("bannerURI"))
            if (!$util.isString(message.bannerURI))
                return "bannerURI: string expected";
        if (message.dueTime != null && message.hasOwnProperty("dueTime"))
            if (!$util.isInteger(message.dueTime) && !(message.dueTime && $util.isInteger(message.dueTime.low) && $util.isInteger(message.dueTime.high)))
                return "dueTime: integer|Long expected";
        return null;
    };

    /**
     * Creates a PromotionBriefInfo message from a plain object. Also converts values to their respective internal types.
     * @function fromObject
     * @memberof PromotionBriefInfo
     * @static
     * @param {Object.<string,*>} object Plain object
     * @returns {PromotionBriefInfo} PromotionBriefInfo
     */
    PromotionBriefInfo.fromObject = function fromObject(object) {
        if (object instanceof $root.PromotionBriefInfo)
            return object;
        var message = new $root.PromotionBriefInfo();
        if (object.promotionKey != null)
            message.promotionKey = String(object.promotionKey);
        if (object.promotionName != null)
            message.promotionName = String(object.promotionName);
        if (object.bannerURI != null)
            message.bannerURI = String(object.bannerURI);
        if (object.dueTime != null)
            if ($util.Long)
                (message.dueTime = $util.Long.fromValue(object.dueTime)).unsigned = true;
            else if (typeof object.dueTime === "string")
                message.dueTime = parseInt(object.dueTime, 10);
            else if (typeof object.dueTime === "number")
                message.dueTime = object.dueTime;
            else if (typeof object.dueTime === "object")
                message.dueTime = new $util.LongBits(object.dueTime.low >>> 0, object.dueTime.high >>> 0).toNumber(true);
        return message;
    };

    /**
     * Creates a plain object from a PromotionBriefInfo message. Also converts values to other types if specified.
     * @function toObject
     * @memberof PromotionBriefInfo
     * @static
     * @param {PromotionBriefInfo} message PromotionBriefInfo
     * @param {$protobuf.IConversionOptions} [options] Conversion options
     * @returns {Object.<string,*>} Plain object
     */
    PromotionBriefInfo.toObject = function toObject(message, options) {
        if (!options)
            options = {};
        var object = {};
        if (options.defaults) {
            object.promotionKey = "";
            object.promotionName = "";
            object.bannerURI = "";
            if ($util.Long) {
                var long = new $util.Long(0, 0, true);
                object.dueTime = options.longs === String ? long.toString() : options.longs === Number ? long.toNumber() : long;
            } else
                object.dueTime = options.longs === String ? "0" : 0;
        }
        if (message.promotionKey != null && message.hasOwnProperty("promotionKey"))
            object.promotionKey = message.promotionKey;
        if (message.promotionName != null && message.hasOwnProperty("promotionName"))
            object.promotionName = message.promotionName;
        if (message.bannerURI != null && message.hasOwnProperty("bannerURI"))
            object.bannerURI = message.bannerURI;
        if (message.dueTime != null && message.hasOwnProperty("dueTime"))
            if (typeof message.dueTime === "number")
                object.dueTime = options.longs === String ? String(message.dueTime) : message.dueTime;
            else
                object.dueTime = options.longs === String ? $util.Long.prototype.toString.call(message.dueTime) : options.longs === Number ? new $util.LongBits(message.dueTime.low >>> 0, message.dueTime.high >>> 0).toNumber(true) : message.dueTime;
        return object;
    };

    /**
     * Converts this PromotionBriefInfo to JSON.
     * @function toJSON
     * @memberof PromotionBriefInfo
     * @instance
     * @returns {Object.<string,*>} JSON object
     */
    PromotionBriefInfo.prototype.toJSON = function toJSON() {
        return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
    };

    /**
     * Gets the default type url for PromotionBriefInfo
     * @function getTypeUrl
     * @memberof PromotionBriefInfo
     * @static
     * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
     * @returns {string} The default type url
     */
    PromotionBriefInfo.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
        if (typeUrlPrefix === undefined) {
            typeUrlPrefix = "type.googleapis.com";
        }
        return typeUrlPrefix + "/PromotionBriefInfo";
    };

    return PromotionBriefInfo;
})();

$root.PromotionBriefResponse = (function() {

    /**
     * Properties of a PromotionBriefResponse.
     * @exports IPromotionBriefResponse
     * @interface IPromotionBriefResponse
     * @property {Array.<IPromotionBriefInfo>|null} [promotions] PromotionBriefResponse promotions
     */

    /**
     * Constructs a new PromotionBriefResponse.
     * @exports PromotionBriefResponse
     * @classdesc Represents a PromotionBriefResponse.
     * @implements IPromotionBriefResponse
     * @constructor
     * @param {IPromotionBriefResponse=} [properties] Properties to set
     */
    function PromotionBriefResponse(properties) {
        this.promotions = [];
        if (properties)
            for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                if (properties[keys[i]] != null)
                    this[keys[i]] = properties[keys[i]];
    }

    /**
     * PromotionBriefResponse promotions.
     * @member {Array.<IPromotionBriefInfo>} promotions
     * @memberof PromotionBriefResponse
     * @instance
     */
    PromotionBriefResponse.prototype.promotions = $util.emptyArray;

    /**
     * Creates a new PromotionBriefResponse instance using the specified properties.
     * @function create
     * @memberof PromotionBriefResponse
     * @static
     * @param {IPromotionBriefResponse=} [properties] Properties to set
     * @returns {PromotionBriefResponse} PromotionBriefResponse instance
     */
    PromotionBriefResponse.create = function create(properties) {
        return new PromotionBriefResponse(properties);
    };

    /**
     * Encodes the specified PromotionBriefResponse message. Does not implicitly {@link PromotionBriefResponse.verify|verify} messages.
     * @function encode
     * @memberof PromotionBriefResponse
     * @static
     * @param {IPromotionBriefResponse} message PromotionBriefResponse message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    PromotionBriefResponse.encode = function encode(message, writer) {
        if (!writer)
            writer = $Writer.create();
        if (message.promotions != null && message.promotions.length)
            for (var i = 0; i < message.promotions.length; ++i)
                $root.PromotionBriefInfo.encode(message.promotions[i], writer.uint32(/* id 1, wireType 2 =*/10).fork()).ldelim();
        return writer;
    };

    /**
     * Encodes the specified PromotionBriefResponse message, length delimited. Does not implicitly {@link PromotionBriefResponse.verify|verify} messages.
     * @function encodeDelimited
     * @memberof PromotionBriefResponse
     * @static
     * @param {IPromotionBriefResponse} message PromotionBriefResponse message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    PromotionBriefResponse.encodeDelimited = function encodeDelimited(message, writer) {
        return this.encode(message, writer).ldelim();
    };

    /**
     * Decodes a PromotionBriefResponse message from the specified reader or buffer.
     * @function decode
     * @memberof PromotionBriefResponse
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @param {number} [length] Message length if known beforehand
     * @returns {PromotionBriefResponse} PromotionBriefResponse
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    PromotionBriefResponse.decode = function decode(reader, length, error) {
        if (!(reader instanceof $Reader))
            reader = $Reader.create(reader);
        var end = length === undefined ? reader.len : reader.pos + length, message = new $root.PromotionBriefResponse();
        while (reader.pos < end) {
            var tag = reader.uint32();
            if (tag === error)
                break;
            switch (tag >>> 3) {
            case 1: {
                    if (!(message.promotions && message.promotions.length))
                        message.promotions = [];
                    message.promotions.push($root.PromotionBriefInfo.decode(reader, reader.uint32()));
                    break;
                }
            default:
                reader.skipType(tag & 7);
                break;
            }
        }
        return message;
    };

    /**
     * Decodes a PromotionBriefResponse message from the specified reader or buffer, length delimited.
     * @function decodeDelimited
     * @memberof PromotionBriefResponse
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @returns {PromotionBriefResponse} PromotionBriefResponse
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    PromotionBriefResponse.decodeDelimited = function decodeDelimited(reader) {
        if (!(reader instanceof $Reader))
            reader = new $Reader(reader);
        return this.decode(reader, reader.uint32());
    };

    /**
     * Verifies a PromotionBriefResponse message.
     * @function verify
     * @memberof PromotionBriefResponse
     * @static
     * @param {Object.<string,*>} message Plain object to verify
     * @returns {string|null} `null` if valid, otherwise the reason why it is not
     */
    PromotionBriefResponse.verify = function verify(message) {
        if (typeof message !== "object" || message === null)
            return "object expected";
        if (message.promotions != null && message.hasOwnProperty("promotions")) {
            if (!Array.isArray(message.promotions))
                return "promotions: array expected";
            for (var i = 0; i < message.promotions.length; ++i) {
                var error = $root.PromotionBriefInfo.verify(message.promotions[i]);
                if (error)
                    return "promotions." + error;
            }
        }
        return null;
    };

    /**
     * Creates a PromotionBriefResponse message from a plain object. Also converts values to their respective internal types.
     * @function fromObject
     * @memberof PromotionBriefResponse
     * @static
     * @param {Object.<string,*>} object Plain object
     * @returns {PromotionBriefResponse} PromotionBriefResponse
     */
    PromotionBriefResponse.fromObject = function fromObject(object) {
        if (object instanceof $root.PromotionBriefResponse)
            return object;
        var message = new $root.PromotionBriefResponse();
        if (object.promotions) {
            if (!Array.isArray(object.promotions))
                throw TypeError(".PromotionBriefResponse.promotions: array expected");
            message.promotions = [];
            for (var i = 0; i < object.promotions.length; ++i) {
                if (typeof object.promotions[i] !== "object")
                    throw TypeError(".PromotionBriefResponse.promotions: object expected");
                message.promotions[i] = $root.PromotionBriefInfo.fromObject(object.promotions[i]);
            }
        }
        return message;
    };

    /**
     * Creates a plain object from a PromotionBriefResponse message. Also converts values to other types if specified.
     * @function toObject
     * @memberof PromotionBriefResponse
     * @static
     * @param {PromotionBriefResponse} message PromotionBriefResponse
     * @param {$protobuf.IConversionOptions} [options] Conversion options
     * @returns {Object.<string,*>} Plain object
     */
    PromotionBriefResponse.toObject = function toObject(message, options) {
        if (!options)
            options = {};
        var object = {};
        if (options.arrays || options.defaults)
            object.promotions = [];
        if (message.promotions && message.promotions.length) {
            object.promotions = [];
            for (var j = 0; j < message.promotions.length; ++j)
                object.promotions[j] = $root.PromotionBriefInfo.toObject(message.promotions[j], options);
        }
        return object;
    };

    /**
     * Converts this PromotionBriefResponse to JSON.
     * @function toJSON
     * @memberof PromotionBriefResponse
     * @instance
     * @returns {Object.<string,*>} JSON object
     */
    PromotionBriefResponse.prototype.toJSON = function toJSON() {
        return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
    };

    /**
     * Gets the default type url for PromotionBriefResponse
     * @function getTypeUrl
     * @memberof PromotionBriefResponse
     * @static
     * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
     * @returns {string} The default type url
     */
    PromotionBriefResponse.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
        if (typeUrlPrefix === undefined) {
            typeUrlPrefix = "type.googleapis.com";
        }
        return typeUrlPrefix + "/PromotionBriefResponse";
    };

    return PromotionBriefResponse;
})();

$root.PromotionModifyRequest = (function() {

    /**
     * Properties of a PromotionModifyRequest.
     * @exports IPromotionModifyRequest
     * @interface IPromotionModifyRequest
     * @property {string|null} [credential] PromotionModifyRequest credential
     * @property {string|null} [promotionKey] PromotionModifyRequest promotionKey
     * @property {string|null} [promotionName] PromotionModifyRequest promotionName
     * @property {string|null} [promotionDetail] PromotionModifyRequest promotionDetail
     * @property {number|Long|null} [dueTime] PromotionModifyRequest dueTime
     * @property {ModifyOperation|null} [operation] PromotionModifyRequest operation
     */

    /**
     * Constructs a new PromotionModifyRequest.
     * @exports PromotionModifyRequest
     * @classdesc Represents a PromotionModifyRequest.
     * @implements IPromotionModifyRequest
     * @constructor
     * @param {IPromotionModifyRequest=} [properties] Properties to set
     */
    function PromotionModifyRequest(properties) {
        if (properties)
            for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                if (properties[keys[i]] != null)
                    this[keys[i]] = properties[keys[i]];
    }

    /**
     * PromotionModifyRequest credential.
     * @member {string} credential
     * @memberof PromotionModifyRequest
     * @instance
     */
    PromotionModifyRequest.prototype.credential = "";

    /**
     * PromotionModifyRequest promotionKey.
     * @member {string} promotionKey
     * @memberof PromotionModifyRequest
     * @instance
     */
    PromotionModifyRequest.prototype.promotionKey = "";

    /**
     * PromotionModifyRequest promotionName.
     * @member {string} promotionName
     * @memberof PromotionModifyRequest
     * @instance
     */
    PromotionModifyRequest.prototype.promotionName = "";

    /**
     * PromotionModifyRequest promotionDetail.
     * @member {string} promotionDetail
     * @memberof PromotionModifyRequest
     * @instance
     */
    PromotionModifyRequest.prototype.promotionDetail = "";

    /**
     * PromotionModifyRequest dueTime.
     * @member {number|Long} dueTime
     * @memberof PromotionModifyRequest
     * @instance
     */
    PromotionModifyRequest.prototype.dueTime = $util.Long ? $util.Long.fromBits(0,0,true) : 0;

    /**
     * PromotionModifyRequest operation.
     * @member {ModifyOperation} operation
     * @memberof PromotionModifyRequest
     * @instance
     */
    PromotionModifyRequest.prototype.operation = 0;

    /**
     * Creates a new PromotionModifyRequest instance using the specified properties.
     * @function create
     * @memberof PromotionModifyRequest
     * @static
     * @param {IPromotionModifyRequest=} [properties] Properties to set
     * @returns {PromotionModifyRequest} PromotionModifyRequest instance
     */
    PromotionModifyRequest.create = function create(properties) {
        return new PromotionModifyRequest(properties);
    };

    /**
     * Encodes the specified PromotionModifyRequest message. Does not implicitly {@link PromotionModifyRequest.verify|verify} messages.
     * @function encode
     * @memberof PromotionModifyRequest
     * @static
     * @param {IPromotionModifyRequest} message PromotionModifyRequest message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    PromotionModifyRequest.encode = function encode(message, writer) {
        if (!writer)
            writer = $Writer.create();
        if (message.credential != null && Object.hasOwnProperty.call(message, "credential"))
            writer.uint32(/* id 1, wireType 2 =*/10).string(message.credential);
        if (message.promotionKey != null && Object.hasOwnProperty.call(message, "promotionKey"))
            writer.uint32(/* id 2, wireType 2 =*/18).string(message.promotionKey);
        if (message.promotionName != null && Object.hasOwnProperty.call(message, "promotionName"))
            writer.uint32(/* id 3, wireType 2 =*/26).string(message.promotionName);
        if (message.promotionDetail != null && Object.hasOwnProperty.call(message, "promotionDetail"))
            writer.uint32(/* id 4, wireType 2 =*/34).string(message.promotionDetail);
        if (message.dueTime != null && Object.hasOwnProperty.call(message, "dueTime"))
            writer.uint32(/* id 5, wireType 0 =*/40).uint64(message.dueTime);
        if (message.operation != null && Object.hasOwnProperty.call(message, "operation"))
            writer.uint32(/* id 6, wireType 0 =*/48).int32(message.operation);
        return writer;
    };

    /**
     * Encodes the specified PromotionModifyRequest message, length delimited. Does not implicitly {@link PromotionModifyRequest.verify|verify} messages.
     * @function encodeDelimited
     * @memberof PromotionModifyRequest
     * @static
     * @param {IPromotionModifyRequest} message PromotionModifyRequest message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    PromotionModifyRequest.encodeDelimited = function encodeDelimited(message, writer) {
        return this.encode(message, writer).ldelim();
    };

    /**
     * Decodes a PromotionModifyRequest message from the specified reader or buffer.
     * @function decode
     * @memberof PromotionModifyRequest
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @param {number} [length] Message length if known beforehand
     * @returns {PromotionModifyRequest} PromotionModifyRequest
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    PromotionModifyRequest.decode = function decode(reader, length, error) {
        if (!(reader instanceof $Reader))
            reader = $Reader.create(reader);
        var end = length === undefined ? reader.len : reader.pos + length, message = new $root.PromotionModifyRequest();
        while (reader.pos < end) {
            var tag = reader.uint32();
            if (tag === error)
                break;
            switch (tag >>> 3) {
            case 1: {
                    message.credential = reader.string();
                    break;
                }
            case 2: {
                    message.promotionKey = reader.string();
                    break;
                }
            case 3: {
                    message.promotionName = reader.string();
                    break;
                }
            case 4: {
                    message.promotionDetail = reader.string();
                    break;
                }
            case 5: {
                    message.dueTime = reader.uint64();
                    break;
                }
            case 6: {
                    message.operation = reader.int32();
                    break;
                }
            default:
                reader.skipType(tag & 7);
                break;
            }
        }
        return message;
    };

    /**
     * Decodes a PromotionModifyRequest message from the specified reader or buffer, length delimited.
     * @function decodeDelimited
     * @memberof PromotionModifyRequest
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @returns {PromotionModifyRequest} PromotionModifyRequest
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    PromotionModifyRequest.decodeDelimited = function decodeDelimited(reader) {
        if (!(reader instanceof $Reader))
            reader = new $Reader(reader);
        return this.decode(reader, reader.uint32());
    };

    /**
     * Verifies a PromotionModifyRequest message.
     * @function verify
     * @memberof PromotionModifyRequest
     * @static
     * @param {Object.<string,*>} message Plain object to verify
     * @returns {string|null} `null` if valid, otherwise the reason why it is not
     */
    PromotionModifyRequest.verify = function verify(message) {
        if (typeof message !== "object" || message === null)
            return "object expected";
        if (message.credential != null && message.hasOwnProperty("credential"))
            if (!$util.isString(message.credential))
                return "credential: string expected";
        if (message.promotionKey != null && message.hasOwnProperty("promotionKey"))
            if (!$util.isString(message.promotionKey))
                return "promotionKey: string expected";
        if (message.promotionName != null && message.hasOwnProperty("promotionName"))
            if (!$util.isString(message.promotionName))
                return "promotionName: string expected";
        if (message.promotionDetail != null && message.hasOwnProperty("promotionDetail"))
            if (!$util.isString(message.promotionDetail))
                return "promotionDetail: string expected";
        if (message.dueTime != null && message.hasOwnProperty("dueTime"))
            if (!$util.isInteger(message.dueTime) && !(message.dueTime && $util.isInteger(message.dueTime.low) && $util.isInteger(message.dueTime.high)))
                return "dueTime: integer|Long expected";
        if (message.operation != null && message.hasOwnProperty("operation"))
            switch (message.operation) {
            default:
                return "operation: enum value expected";
            case 0:
            case 1:
            case 2:
                break;
            }
        return null;
    };

    /**
     * Creates a PromotionModifyRequest message from a plain object. Also converts values to their respective internal types.
     * @function fromObject
     * @memberof PromotionModifyRequest
     * @static
     * @param {Object.<string,*>} object Plain object
     * @returns {PromotionModifyRequest} PromotionModifyRequest
     */
    PromotionModifyRequest.fromObject = function fromObject(object) {
        if (object instanceof $root.PromotionModifyRequest)
            return object;
        var message = new $root.PromotionModifyRequest();
        if (object.credential != null)
            message.credential = String(object.credential);
        if (object.promotionKey != null)
            message.promotionKey = String(object.promotionKey);
        if (object.promotionName != null)
            message.promotionName = String(object.promotionName);
        if (object.promotionDetail != null)
            message.promotionDetail = String(object.promotionDetail);
        if (object.dueTime != null)
            if ($util.Long)
                (message.dueTime = $util.Long.fromValue(object.dueTime)).unsigned = true;
            else if (typeof object.dueTime === "string")
                message.dueTime = parseInt(object.dueTime, 10);
            else if (typeof object.dueTime === "number")
                message.dueTime = object.dueTime;
            else if (typeof object.dueTime === "object")
                message.dueTime = new $util.LongBits(object.dueTime.low >>> 0, object.dueTime.high >>> 0).toNumber(true);
        switch (object.operation) {
        default:
            if (typeof object.operation === "number") {
                message.operation = object.operation;
                break;
            }
            break;
        case "OP_ADD":
        case 0:
            message.operation = 0;
            break;
        case "OP_REMOVE":
        case 1:
            message.operation = 1;
            break;
        case "OP_MODIFY":
        case 2:
            message.operation = 2;
            break;
        }
        return message;
    };

    /**
     * Creates a plain object from a PromotionModifyRequest message. Also converts values to other types if specified.
     * @function toObject
     * @memberof PromotionModifyRequest
     * @static
     * @param {PromotionModifyRequest} message PromotionModifyRequest
     * @param {$protobuf.IConversionOptions} [options] Conversion options
     * @returns {Object.<string,*>} Plain object
     */
    PromotionModifyRequest.toObject = function toObject(message, options) {
        if (!options)
            options = {};
        var object = {};
        if (options.defaults) {
            object.credential = "";
            object.promotionKey = "";
            object.promotionName = "";
            object.promotionDetail = "";
            if ($util.Long) {
                var long = new $util.Long(0, 0, true);
                object.dueTime = options.longs === String ? long.toString() : options.longs === Number ? long.toNumber() : long;
            } else
                object.dueTime = options.longs === String ? "0" : 0;
            object.operation = options.enums === String ? "OP_ADD" : 0;
        }
        if (message.credential != null && message.hasOwnProperty("credential"))
            object.credential = message.credential;
        if (message.promotionKey != null && message.hasOwnProperty("promotionKey"))
            object.promotionKey = message.promotionKey;
        if (message.promotionName != null && message.hasOwnProperty("promotionName"))
            object.promotionName = message.promotionName;
        if (message.promotionDetail != null && message.hasOwnProperty("promotionDetail"))
            object.promotionDetail = message.promotionDetail;
        if (message.dueTime != null && message.hasOwnProperty("dueTime"))
            if (typeof message.dueTime === "number")
                object.dueTime = options.longs === String ? String(message.dueTime) : message.dueTime;
            else
                object.dueTime = options.longs === String ? $util.Long.prototype.toString.call(message.dueTime) : options.longs === Number ? new $util.LongBits(message.dueTime.low >>> 0, message.dueTime.high >>> 0).toNumber(true) : message.dueTime;
        if (message.operation != null && message.hasOwnProperty("operation"))
            object.operation = options.enums === String ? $root.ModifyOperation[message.operation] === undefined ? message.operation : $root.ModifyOperation[message.operation] : message.operation;
        return object;
    };

    /**
     * Converts this PromotionModifyRequest to JSON.
     * @function toJSON
     * @memberof PromotionModifyRequest
     * @instance
     * @returns {Object.<string,*>} JSON object
     */
    PromotionModifyRequest.prototype.toJSON = function toJSON() {
        return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
    };

    /**
     * Gets the default type url for PromotionModifyRequest
     * @function getTypeUrl
     * @memberof PromotionModifyRequest
     * @static
     * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
     * @returns {string} The default type url
     */
    PromotionModifyRequest.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
        if (typeUrlPrefix === undefined) {
            typeUrlPrefix = "type.googleapis.com";
        }
        return typeUrlPrefix + "/PromotionModifyRequest";
    };

    return PromotionModifyRequest;
})();

$root.PromotionSpecInfo = (function() {

    /**
     * Properties of a PromotionSpecInfo.
     * @exports IPromotionSpecInfo
     * @interface IPromotionSpecInfo
     * @property {string|null} [specKey] PromotionSpecInfo specKey
     * @property {string|null} [specName] PromotionSpecInfo specName
     * @property {string|null} [commodityName] PromotionSpecInfo commodityName
     * @property {IDecimal|null} [basePrice] PromotionSpecInfo basePrice
     * @property {IDecimal|null} [discount] PromotionSpecInfo discount
     */

    /**
     * Constructs a new PromotionSpecInfo.
     * @exports PromotionSpecInfo
     * @classdesc Represents a PromotionSpecInfo.
     * @implements IPromotionSpecInfo
     * @constructor
     * @param {IPromotionSpecInfo=} [properties] Properties to set
     */
    function PromotionSpecInfo(properties) {
        if (properties)
            for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                if (properties[keys[i]] != null)
                    this[keys[i]] = properties[keys[i]];
    }

    /**
     * PromotionSpecInfo specKey.
     * @member {string} specKey
     * @memberof PromotionSpecInfo
     * @instance
     */
    PromotionSpecInfo.prototype.specKey = "";

    /**
     * PromotionSpecInfo specName.
     * @member {string} specName
     * @memberof PromotionSpecInfo
     * @instance
     */
    PromotionSpecInfo.prototype.specName = "";

    /**
     * PromotionSpecInfo commodityName.
     * @member {string} commodityName
     * @memberof PromotionSpecInfo
     * @instance
     */
    PromotionSpecInfo.prototype.commodityName = "";

    /**
     * PromotionSpecInfo basePrice.
     * @member {IDecimal|null|undefined} basePrice
     * @memberof PromotionSpecInfo
     * @instance
     */
    PromotionSpecInfo.prototype.basePrice = null;

    /**
     * PromotionSpecInfo discount.
     * @member {IDecimal|null|undefined} discount
     * @memberof PromotionSpecInfo
     * @instance
     */
    PromotionSpecInfo.prototype.discount = null;

    /**
     * Creates a new PromotionSpecInfo instance using the specified properties.
     * @function create
     * @memberof PromotionSpecInfo
     * @static
     * @param {IPromotionSpecInfo=} [properties] Properties to set
     * @returns {PromotionSpecInfo} PromotionSpecInfo instance
     */
    PromotionSpecInfo.create = function create(properties) {
        return new PromotionSpecInfo(properties);
    };

    /**
     * Encodes the specified PromotionSpecInfo message. Does not implicitly {@link PromotionSpecInfo.verify|verify} messages.
     * @function encode
     * @memberof PromotionSpecInfo
     * @static
     * @param {IPromotionSpecInfo} message PromotionSpecInfo message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    PromotionSpecInfo.encode = function encode(message, writer) {
        if (!writer)
            writer = $Writer.create();
        if (message.specKey != null && Object.hasOwnProperty.call(message, "specKey"))
            writer.uint32(/* id 1, wireType 2 =*/10).string(message.specKey);
        if (message.specName != null && Object.hasOwnProperty.call(message, "specName"))
            writer.uint32(/* id 2, wireType 2 =*/18).string(message.specName);
        if (message.commodityName != null && Object.hasOwnProperty.call(message, "commodityName"))
            writer.uint32(/* id 3, wireType 2 =*/26).string(message.commodityName);
        if (message.basePrice != null && Object.hasOwnProperty.call(message, "basePrice"))
            $root.Decimal.encode(message.basePrice, writer.uint32(/* id 4, wireType 2 =*/34).fork()).ldelim();
        if (message.discount != null && Object.hasOwnProperty.call(message, "discount"))
            $root.Decimal.encode(message.discount, writer.uint32(/* id 5, wireType 2 =*/42).fork()).ldelim();
        return writer;
    };

    /**
     * Encodes the specified PromotionSpecInfo message, length delimited. Does not implicitly {@link PromotionSpecInfo.verify|verify} messages.
     * @function encodeDelimited
     * @memberof PromotionSpecInfo
     * @static
     * @param {IPromotionSpecInfo} message PromotionSpecInfo message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    PromotionSpecInfo.encodeDelimited = function encodeDelimited(message, writer) {
        return this.encode(message, writer).ldelim();
    };

    /**
     * Decodes a PromotionSpecInfo message from the specified reader or buffer.
     * @function decode
     * @memberof PromotionSpecInfo
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @param {number} [length] Message length if known beforehand
     * @returns {PromotionSpecInfo} PromotionSpecInfo
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    PromotionSpecInfo.decode = function decode(reader, length, error) {
        if (!(reader instanceof $Reader))
            reader = $Reader.create(reader);
        var end = length === undefined ? reader.len : reader.pos + length, message = new $root.PromotionSpecInfo();
        while (reader.pos < end) {
            var tag = reader.uint32();
            if (tag === error)
                break;
            switch (tag >>> 3) {
            case 1: {
                    message.specKey = reader.string();
                    break;
                }
            case 2: {
                    message.specName = reader.string();
                    break;
                }
            case 3: {
                    message.commodityName = reader.string();
                    break;
                }
            case 4: {
                    message.basePrice = $root.Decimal.decode(reader, reader.uint32());
                    break;
                }
            case 5: {
                    message.discount = $root.Decimal.decode(reader, reader.uint32());
                    break;
                }
            default:
                reader.skipType(tag & 7);
                break;
            }
        }
        return message;
    };

    /**
     * Decodes a PromotionSpecInfo message from the specified reader or buffer, length delimited.
     * @function decodeDelimited
     * @memberof PromotionSpecInfo
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @returns {PromotionSpecInfo} PromotionSpecInfo
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    PromotionSpecInfo.decodeDelimited = function decodeDelimited(reader) {
        if (!(reader instanceof $Reader))
            reader = new $Reader(reader);
        return this.decode(reader, reader.uint32());
    };

    /**
     * Verifies a PromotionSpecInfo message.
     * @function verify
     * @memberof PromotionSpecInfo
     * @static
     * @param {Object.<string,*>} message Plain object to verify
     * @returns {string|null} `null` if valid, otherwise the reason why it is not
     */
    PromotionSpecInfo.verify = function verify(message) {
        if (typeof message !== "object" || message === null)
            return "object expected";
        if (message.specKey != null && message.hasOwnProperty("specKey"))
            if (!$util.isString(message.specKey))
                return "specKey: string expected";
        if (message.specName != null && message.hasOwnProperty("specName"))
            if (!$util.isString(message.specName))
                return "specName: string expected";
        if (message.commodityName != null && message.hasOwnProperty("commodityName"))
            if (!$util.isString(message.commodityName))
                return "commodityName: string expected";
        if (message.basePrice != null && message.hasOwnProperty("basePrice")) {
            var error = $root.Decimal.verify(message.basePrice);
            if (error)
                return "basePrice." + error;
        }
        if (message.discount != null && message.hasOwnProperty("discount")) {
            var error = $root.Decimal.verify(message.discount);
            if (error)
                return "discount." + error;
        }
        return null;
    };

    /**
     * Creates a PromotionSpecInfo message from a plain object. Also converts values to their respective internal types.
     * @function fromObject
     * @memberof PromotionSpecInfo
     * @static
     * @param {Object.<string,*>} object Plain object
     * @returns {PromotionSpecInfo} PromotionSpecInfo
     */
    PromotionSpecInfo.fromObject = function fromObject(object) {
        if (object instanceof $root.PromotionSpecInfo)
            return object;
        var message = new $root.PromotionSpecInfo();
        if (object.specKey != null)
            message.specKey = String(object.specKey);
        if (object.specName != null)
            message.specName = String(object.specName);
        if (object.commodityName != null)
            message.commodityName = String(object.commodityName);
        if (object.basePrice != null) {
            if (typeof object.basePrice !== "object")
                throw TypeError(".PromotionSpecInfo.basePrice: object expected");
            message.basePrice = $root.Decimal.fromObject(object.basePrice);
        }
        if (object.discount != null) {
            if (typeof object.discount !== "object")
                throw TypeError(".PromotionSpecInfo.discount: object expected");
            message.discount = $root.Decimal.fromObject(object.discount);
        }
        return message;
    };

    /**
     * Creates a plain object from a PromotionSpecInfo message. Also converts values to other types if specified.
     * @function toObject
     * @memberof PromotionSpecInfo
     * @static
     * @param {PromotionSpecInfo} message PromotionSpecInfo
     * @param {$protobuf.IConversionOptions} [options] Conversion options
     * @returns {Object.<string,*>} Plain object
     */
    PromotionSpecInfo.toObject = function toObject(message, options) {
        if (!options)
            options = {};
        var object = {};
        if (options.defaults) {
            object.specKey = "";
            object.specName = "";
            object.commodityName = "";
            object.basePrice = null;
            object.discount = null;
        }
        if (message.specKey != null && message.hasOwnProperty("specKey"))
            object.specKey = message.specKey;
        if (message.specName != null && message.hasOwnProperty("specName"))
            object.specName = message.specName;
        if (message.commodityName != null && message.hasOwnProperty("commodityName"))
            object.commodityName = message.commodityName;
        if (message.basePrice != null && message.hasOwnProperty("basePrice"))
            object.basePrice = $root.Decimal.toObject(message.basePrice, options);
        if (message.discount != null && message.hasOwnProperty("discount"))
            object.discount = $root.Decimal.toObject(message.discount, options);
        return object;
    };

    /**
     * Converts this PromotionSpecInfo to JSON.
     * @function toJSON
     * @memberof PromotionSpecInfo
     * @instance
     * @returns {Object.<string,*>} JSON object
     */
    PromotionSpecInfo.prototype.toJSON = function toJSON() {
        return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
    };

    /**
     * Gets the default type url for PromotionSpecInfo
     * @function getTypeUrl
     * @memberof PromotionSpecInfo
     * @static
     * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
     * @returns {string} The default type url
     */
    PromotionSpecInfo.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
        if (typeUrlPrefix === undefined) {
            typeUrlPrefix = "type.googleapis.com";
        }
        return typeUrlPrefix + "/PromotionSpecInfo";
    };

    return PromotionSpecInfo;
})();

$root.PromotionSpecResponse = (function() {

    /**
     * Properties of a PromotionSpecResponse.
     * @exports IPromotionSpecResponse
     * @interface IPromotionSpecResponse
     * @property {boolean|null} [more] PromotionSpecResponse more
     * @property {Array.<IPromotionSpecInfo>|null} [infos] PromotionSpecResponse infos
     */

    /**
     * Constructs a new PromotionSpecResponse.
     * @exports PromotionSpecResponse
     * @classdesc Represents a PromotionSpecResponse.
     * @implements IPromotionSpecResponse
     * @constructor
     * @param {IPromotionSpecResponse=} [properties] Properties to set
     */
    function PromotionSpecResponse(properties) {
        this.infos = [];
        if (properties)
            for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                if (properties[keys[i]] != null)
                    this[keys[i]] = properties[keys[i]];
    }

    /**
     * PromotionSpecResponse more.
     * @member {boolean} more
     * @memberof PromotionSpecResponse
     * @instance
     */
    PromotionSpecResponse.prototype.more = false;

    /**
     * PromotionSpecResponse infos.
     * @member {Array.<IPromotionSpecInfo>} infos
     * @memberof PromotionSpecResponse
     * @instance
     */
    PromotionSpecResponse.prototype.infos = $util.emptyArray;

    /**
     * Creates a new PromotionSpecResponse instance using the specified properties.
     * @function create
     * @memberof PromotionSpecResponse
     * @static
     * @param {IPromotionSpecResponse=} [properties] Properties to set
     * @returns {PromotionSpecResponse} PromotionSpecResponse instance
     */
    PromotionSpecResponse.create = function create(properties) {
        return new PromotionSpecResponse(properties);
    };

    /**
     * Encodes the specified PromotionSpecResponse message. Does not implicitly {@link PromotionSpecResponse.verify|verify} messages.
     * @function encode
     * @memberof PromotionSpecResponse
     * @static
     * @param {IPromotionSpecResponse} message PromotionSpecResponse message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    PromotionSpecResponse.encode = function encode(message, writer) {
        if (!writer)
            writer = $Writer.create();
        if (message.more != null && Object.hasOwnProperty.call(message, "more"))
            writer.uint32(/* id 1, wireType 0 =*/8).bool(message.more);
        if (message.infos != null && message.infos.length)
            for (var i = 0; i < message.infos.length; ++i)
                $root.PromotionSpecInfo.encode(message.infos[i], writer.uint32(/* id 2, wireType 2 =*/18).fork()).ldelim();
        return writer;
    };

    /**
     * Encodes the specified PromotionSpecResponse message, length delimited. Does not implicitly {@link PromotionSpecResponse.verify|verify} messages.
     * @function encodeDelimited
     * @memberof PromotionSpecResponse
     * @static
     * @param {IPromotionSpecResponse} message PromotionSpecResponse message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    PromotionSpecResponse.encodeDelimited = function encodeDelimited(message, writer) {
        return this.encode(message, writer).ldelim();
    };

    /**
     * Decodes a PromotionSpecResponse message from the specified reader or buffer.
     * @function decode
     * @memberof PromotionSpecResponse
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @param {number} [length] Message length if known beforehand
     * @returns {PromotionSpecResponse} PromotionSpecResponse
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    PromotionSpecResponse.decode = function decode(reader, length, error) {
        if (!(reader instanceof $Reader))
            reader = $Reader.create(reader);
        var end = length === undefined ? reader.len : reader.pos + length, message = new $root.PromotionSpecResponse();
        while (reader.pos < end) {
            var tag = reader.uint32();
            if (tag === error)
                break;
            switch (tag >>> 3) {
            case 1: {
                    message.more = reader.bool();
                    break;
                }
            case 2: {
                    if (!(message.infos && message.infos.length))
                        message.infos = [];
                    message.infos.push($root.PromotionSpecInfo.decode(reader, reader.uint32()));
                    break;
                }
            default:
                reader.skipType(tag & 7);
                break;
            }
        }
        return message;
    };

    /**
     * Decodes a PromotionSpecResponse message from the specified reader or buffer, length delimited.
     * @function decodeDelimited
     * @memberof PromotionSpecResponse
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @returns {PromotionSpecResponse} PromotionSpecResponse
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    PromotionSpecResponse.decodeDelimited = function decodeDelimited(reader) {
        if (!(reader instanceof $Reader))
            reader = new $Reader(reader);
        return this.decode(reader, reader.uint32());
    };

    /**
     * Verifies a PromotionSpecResponse message.
     * @function verify
     * @memberof PromotionSpecResponse
     * @static
     * @param {Object.<string,*>} message Plain object to verify
     * @returns {string|null} `null` if valid, otherwise the reason why it is not
     */
    PromotionSpecResponse.verify = function verify(message) {
        if (typeof message !== "object" || message === null)
            return "object expected";
        if (message.more != null && message.hasOwnProperty("more"))
            if (typeof message.more !== "boolean")
                return "more: boolean expected";
        if (message.infos != null && message.hasOwnProperty("infos")) {
            if (!Array.isArray(message.infos))
                return "infos: array expected";
            for (var i = 0; i < message.infos.length; ++i) {
                var error = $root.PromotionSpecInfo.verify(message.infos[i]);
                if (error)
                    return "infos." + error;
            }
        }
        return null;
    };

    /**
     * Creates a PromotionSpecResponse message from a plain object. Also converts values to their respective internal types.
     * @function fromObject
     * @memberof PromotionSpecResponse
     * @static
     * @param {Object.<string,*>} object Plain object
     * @returns {PromotionSpecResponse} PromotionSpecResponse
     */
    PromotionSpecResponse.fromObject = function fromObject(object) {
        if (object instanceof $root.PromotionSpecResponse)
            return object;
        var message = new $root.PromotionSpecResponse();
        if (object.more != null)
            message.more = Boolean(object.more);
        if (object.infos) {
            if (!Array.isArray(object.infos))
                throw TypeError(".PromotionSpecResponse.infos: array expected");
            message.infos = [];
            for (var i = 0; i < object.infos.length; ++i) {
                if (typeof object.infos[i] !== "object")
                    throw TypeError(".PromotionSpecResponse.infos: object expected");
                message.infos[i] = $root.PromotionSpecInfo.fromObject(object.infos[i]);
            }
        }
        return message;
    };

    /**
     * Creates a plain object from a PromotionSpecResponse message. Also converts values to other types if specified.
     * @function toObject
     * @memberof PromotionSpecResponse
     * @static
     * @param {PromotionSpecResponse} message PromotionSpecResponse
     * @param {$protobuf.IConversionOptions} [options] Conversion options
     * @returns {Object.<string,*>} Plain object
     */
    PromotionSpecResponse.toObject = function toObject(message, options) {
        if (!options)
            options = {};
        var object = {};
        if (options.arrays || options.defaults)
            object.infos = [];
        if (options.defaults)
            object.more = false;
        if (message.more != null && message.hasOwnProperty("more"))
            object.more = message.more;
        if (message.infos && message.infos.length) {
            object.infos = [];
            for (var j = 0; j < message.infos.length; ++j)
                object.infos[j] = $root.PromotionSpecInfo.toObject(message.infos[j], options);
        }
        return object;
    };

    /**
     * Converts this PromotionSpecResponse to JSON.
     * @function toJSON
     * @memberof PromotionSpecResponse
     * @instance
     * @returns {Object.<string,*>} JSON object
     */
    PromotionSpecResponse.prototype.toJSON = function toJSON() {
        return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
    };

    /**
     * Gets the default type url for PromotionSpecResponse
     * @function getTypeUrl
     * @memberof PromotionSpecResponse
     * @static
     * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
     * @returns {string} The default type url
     */
    PromotionSpecResponse.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
        if (typeUrlPrefix === undefined) {
            typeUrlPrefix = "type.googleapis.com";
        }
        return typeUrlPrefix + "/PromotionSpecResponse";
    };

    return PromotionSpecResponse;
})();

$root.ShoppingCartEntryInfo = (function() {

    /**
     * Properties of a ShoppingCartEntryInfo.
     * @exports IShoppingCartEntryInfo
     * @interface IShoppingCartEntryInfo
     * @property {string|null} [entryKey] ShoppingCartEntryInfo entryKey
     * @property {string|null} [specName] ShoppingCartEntryInfo specName
     * @property {string|null} [commodityName] ShoppingCartEntryInfo commodityName
     * @property {string|null} [briefURI] ShoppingCartEntryInfo briefURI
     * @property {number|null} [amount] ShoppingCartEntryInfo amount
     * @property {number|null} [inStock] ShoppingCartEntryInfo inStock
     * @property {IDecimal|null} [basePrice] ShoppingCartEntryInfo basePrice
     * @property {boolean|null} [hasPromotion] ShoppingCartEntryInfo hasPromotion
     * @property {IDecimal|null} [discount] ShoppingCartEntryInfo discount
     */

    /**
     * Constructs a new ShoppingCartEntryInfo.
     * @exports ShoppingCartEntryInfo
     * @classdesc Represents a ShoppingCartEntryInfo.
     * @implements IShoppingCartEntryInfo
     * @constructor
     * @param {IShoppingCartEntryInfo=} [properties] Properties to set
     */
    function ShoppingCartEntryInfo(properties) {
        if (properties)
            for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                if (properties[keys[i]] != null)
                    this[keys[i]] = properties[keys[i]];
    }

    /**
     * ShoppingCartEntryInfo entryKey.
     * @member {string} entryKey
     * @memberof ShoppingCartEntryInfo
     * @instance
     */
    ShoppingCartEntryInfo.prototype.entryKey = "";

    /**
     * ShoppingCartEntryInfo specName.
     * @member {string} specName
     * @memberof ShoppingCartEntryInfo
     * @instance
     */
    ShoppingCartEntryInfo.prototype.specName = "";

    /**
     * ShoppingCartEntryInfo commodityName.
     * @member {string} commodityName
     * @memberof ShoppingCartEntryInfo
     * @instance
     */
    ShoppingCartEntryInfo.prototype.commodityName = "";

    /**
     * ShoppingCartEntryInfo briefURI.
     * @member {string} briefURI
     * @memberof ShoppingCartEntryInfo
     * @instance
     */
    ShoppingCartEntryInfo.prototype.briefURI = "";

    /**
     * ShoppingCartEntryInfo amount.
     * @member {number} amount
     * @memberof ShoppingCartEntryInfo
     * @instance
     */
    ShoppingCartEntryInfo.prototype.amount = 0;

    /**
     * ShoppingCartEntryInfo inStock.
     * @member {number} inStock
     * @memberof ShoppingCartEntryInfo
     * @instance
     */
    ShoppingCartEntryInfo.prototype.inStock = 0;

    /**
     * ShoppingCartEntryInfo basePrice.
     * @member {IDecimal|null|undefined} basePrice
     * @memberof ShoppingCartEntryInfo
     * @instance
     */
    ShoppingCartEntryInfo.prototype.basePrice = null;

    /**
     * ShoppingCartEntryInfo hasPromotion.
     * @member {boolean} hasPromotion
     * @memberof ShoppingCartEntryInfo
     * @instance
     */
    ShoppingCartEntryInfo.prototype.hasPromotion = false;

    /**
     * ShoppingCartEntryInfo discount.
     * @member {IDecimal|null|undefined} discount
     * @memberof ShoppingCartEntryInfo
     * @instance
     */
    ShoppingCartEntryInfo.prototype.discount = null;

    /**
     * Creates a new ShoppingCartEntryInfo instance using the specified properties.
     * @function create
     * @memberof ShoppingCartEntryInfo
     * @static
     * @param {IShoppingCartEntryInfo=} [properties] Properties to set
     * @returns {ShoppingCartEntryInfo} ShoppingCartEntryInfo instance
     */
    ShoppingCartEntryInfo.create = function create(properties) {
        return new ShoppingCartEntryInfo(properties);
    };

    /**
     * Encodes the specified ShoppingCartEntryInfo message. Does not implicitly {@link ShoppingCartEntryInfo.verify|verify} messages.
     * @function encode
     * @memberof ShoppingCartEntryInfo
     * @static
     * @param {IShoppingCartEntryInfo} message ShoppingCartEntryInfo message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    ShoppingCartEntryInfo.encode = function encode(message, writer) {
        if (!writer)
            writer = $Writer.create();
        if (message.entryKey != null && Object.hasOwnProperty.call(message, "entryKey"))
            writer.uint32(/* id 1, wireType 2 =*/10).string(message.entryKey);
        if (message.specName != null && Object.hasOwnProperty.call(message, "specName"))
            writer.uint32(/* id 2, wireType 2 =*/18).string(message.specName);
        if (message.commodityName != null && Object.hasOwnProperty.call(message, "commodityName"))
            writer.uint32(/* id 3, wireType 2 =*/26).string(message.commodityName);
        if (message.briefURI != null && Object.hasOwnProperty.call(message, "briefURI"))
            writer.uint32(/* id 4, wireType 2 =*/34).string(message.briefURI);
        if (message.amount != null && Object.hasOwnProperty.call(message, "amount"))
            writer.uint32(/* id 5, wireType 0 =*/40).uint32(message.amount);
        if (message.inStock != null && Object.hasOwnProperty.call(message, "inStock"))
            writer.uint32(/* id 6, wireType 0 =*/48).uint32(message.inStock);
        if (message.basePrice != null && Object.hasOwnProperty.call(message, "basePrice"))
            $root.Decimal.encode(message.basePrice, writer.uint32(/* id 7, wireType 2 =*/58).fork()).ldelim();
        if (message.hasPromotion != null && Object.hasOwnProperty.call(message, "hasPromotion"))
            writer.uint32(/* id 8, wireType 0 =*/64).bool(message.hasPromotion);
        if (message.discount != null && Object.hasOwnProperty.call(message, "discount"))
            $root.Decimal.encode(message.discount, writer.uint32(/* id 9, wireType 2 =*/74).fork()).ldelim();
        return writer;
    };

    /**
     * Encodes the specified ShoppingCartEntryInfo message, length delimited. Does not implicitly {@link ShoppingCartEntryInfo.verify|verify} messages.
     * @function encodeDelimited
     * @memberof ShoppingCartEntryInfo
     * @static
     * @param {IShoppingCartEntryInfo} message ShoppingCartEntryInfo message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    ShoppingCartEntryInfo.encodeDelimited = function encodeDelimited(message, writer) {
        return this.encode(message, writer).ldelim();
    };

    /**
     * Decodes a ShoppingCartEntryInfo message from the specified reader or buffer.
     * @function decode
     * @memberof ShoppingCartEntryInfo
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @param {number} [length] Message length if known beforehand
     * @returns {ShoppingCartEntryInfo} ShoppingCartEntryInfo
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    ShoppingCartEntryInfo.decode = function decode(reader, length, error) {
        if (!(reader instanceof $Reader))
            reader = $Reader.create(reader);
        var end = length === undefined ? reader.len : reader.pos + length, message = new $root.ShoppingCartEntryInfo();
        while (reader.pos < end) {
            var tag = reader.uint32();
            if (tag === error)
                break;
            switch (tag >>> 3) {
            case 1: {
                    message.entryKey = reader.string();
                    break;
                }
            case 2: {
                    message.specName = reader.string();
                    break;
                }
            case 3: {
                    message.commodityName = reader.string();
                    break;
                }
            case 4: {
                    message.briefURI = reader.string();
                    break;
                }
            case 5: {
                    message.amount = reader.uint32();
                    break;
                }
            case 6: {
                    message.inStock = reader.uint32();
                    break;
                }
            case 7: {
                    message.basePrice = $root.Decimal.decode(reader, reader.uint32());
                    break;
                }
            case 8: {
                    message.hasPromotion = reader.bool();
                    break;
                }
            case 9: {
                    message.discount = $root.Decimal.decode(reader, reader.uint32());
                    break;
                }
            default:
                reader.skipType(tag & 7);
                break;
            }
        }
        return message;
    };

    /**
     * Decodes a ShoppingCartEntryInfo message from the specified reader or buffer, length delimited.
     * @function decodeDelimited
     * @memberof ShoppingCartEntryInfo
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @returns {ShoppingCartEntryInfo} ShoppingCartEntryInfo
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    ShoppingCartEntryInfo.decodeDelimited = function decodeDelimited(reader) {
        if (!(reader instanceof $Reader))
            reader = new $Reader(reader);
        return this.decode(reader, reader.uint32());
    };

    /**
     * Verifies a ShoppingCartEntryInfo message.
     * @function verify
     * @memberof ShoppingCartEntryInfo
     * @static
     * @param {Object.<string,*>} message Plain object to verify
     * @returns {string|null} `null` if valid, otherwise the reason why it is not
     */
    ShoppingCartEntryInfo.verify = function verify(message) {
        if (typeof message !== "object" || message === null)
            return "object expected";
        if (message.entryKey != null && message.hasOwnProperty("entryKey"))
            if (!$util.isString(message.entryKey))
                return "entryKey: string expected";
        if (message.specName != null && message.hasOwnProperty("specName"))
            if (!$util.isString(message.specName))
                return "specName: string expected";
        if (message.commodityName != null && message.hasOwnProperty("commodityName"))
            if (!$util.isString(message.commodityName))
                return "commodityName: string expected";
        if (message.briefURI != null && message.hasOwnProperty("briefURI"))
            if (!$util.isString(message.briefURI))
                return "briefURI: string expected";
        if (message.amount != null && message.hasOwnProperty("amount"))
            if (!$util.isInteger(message.amount))
                return "amount: integer expected";
        if (message.inStock != null && message.hasOwnProperty("inStock"))
            if (!$util.isInteger(message.inStock))
                return "inStock: integer expected";
        if (message.basePrice != null && message.hasOwnProperty("basePrice")) {
            var error = $root.Decimal.verify(message.basePrice);
            if (error)
                return "basePrice." + error;
        }
        if (message.hasPromotion != null && message.hasOwnProperty("hasPromotion"))
            if (typeof message.hasPromotion !== "boolean")
                return "hasPromotion: boolean expected";
        if (message.discount != null && message.hasOwnProperty("discount")) {
            var error = $root.Decimal.verify(message.discount);
            if (error)
                return "discount." + error;
        }
        return null;
    };

    /**
     * Creates a ShoppingCartEntryInfo message from a plain object. Also converts values to their respective internal types.
     * @function fromObject
     * @memberof ShoppingCartEntryInfo
     * @static
     * @param {Object.<string,*>} object Plain object
     * @returns {ShoppingCartEntryInfo} ShoppingCartEntryInfo
     */
    ShoppingCartEntryInfo.fromObject = function fromObject(object) {
        if (object instanceof $root.ShoppingCartEntryInfo)
            return object;
        var message = new $root.ShoppingCartEntryInfo();
        if (object.entryKey != null)
            message.entryKey = String(object.entryKey);
        if (object.specName != null)
            message.specName = String(object.specName);
        if (object.commodityName != null)
            message.commodityName = String(object.commodityName);
        if (object.briefURI != null)
            message.briefURI = String(object.briefURI);
        if (object.amount != null)
            message.amount = object.amount >>> 0;
        if (object.inStock != null)
            message.inStock = object.inStock >>> 0;
        if (object.basePrice != null) {
            if (typeof object.basePrice !== "object")
                throw TypeError(".ShoppingCartEntryInfo.basePrice: object expected");
            message.basePrice = $root.Decimal.fromObject(object.basePrice);
        }
        if (object.hasPromotion != null)
            message.hasPromotion = Boolean(object.hasPromotion);
        if (object.discount != null) {
            if (typeof object.discount !== "object")
                throw TypeError(".ShoppingCartEntryInfo.discount: object expected");
            message.discount = $root.Decimal.fromObject(object.discount);
        }
        return message;
    };

    /**
     * Creates a plain object from a ShoppingCartEntryInfo message. Also converts values to other types if specified.
     * @function toObject
     * @memberof ShoppingCartEntryInfo
     * @static
     * @param {ShoppingCartEntryInfo} message ShoppingCartEntryInfo
     * @param {$protobuf.IConversionOptions} [options] Conversion options
     * @returns {Object.<string,*>} Plain object
     */
    ShoppingCartEntryInfo.toObject = function toObject(message, options) {
        if (!options)
            options = {};
        var object = {};
        if (options.defaults) {
            object.entryKey = "";
            object.specName = "";
            object.commodityName = "";
            object.briefURI = "";
            object.amount = 0;
            object.inStock = 0;
            object.basePrice = null;
            object.hasPromotion = false;
            object.discount = null;
        }
        if (message.entryKey != null && message.hasOwnProperty("entryKey"))
            object.entryKey = message.entryKey;
        if (message.specName != null && message.hasOwnProperty("specName"))
            object.specName = message.specName;
        if (message.commodityName != null && message.hasOwnProperty("commodityName"))
            object.commodityName = message.commodityName;
        if (message.briefURI != null && message.hasOwnProperty("briefURI"))
            object.briefURI = message.briefURI;
        if (message.amount != null && message.hasOwnProperty("amount"))
            object.amount = message.amount;
        if (message.inStock != null && message.hasOwnProperty("inStock"))
            object.inStock = message.inStock;
        if (message.basePrice != null && message.hasOwnProperty("basePrice"))
            object.basePrice = $root.Decimal.toObject(message.basePrice, options);
        if (message.hasPromotion != null && message.hasOwnProperty("hasPromotion"))
            object.hasPromotion = message.hasPromotion;
        if (message.discount != null && message.hasOwnProperty("discount"))
            object.discount = $root.Decimal.toObject(message.discount, options);
        return object;
    };

    /**
     * Converts this ShoppingCartEntryInfo to JSON.
     * @function toJSON
     * @memberof ShoppingCartEntryInfo
     * @instance
     * @returns {Object.<string,*>} JSON object
     */
    ShoppingCartEntryInfo.prototype.toJSON = function toJSON() {
        return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
    };

    /**
     * Gets the default type url for ShoppingCartEntryInfo
     * @function getTypeUrl
     * @memberof ShoppingCartEntryInfo
     * @static
     * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
     * @returns {string} The default type url
     */
    ShoppingCartEntryInfo.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
        if (typeUrlPrefix === undefined) {
            typeUrlPrefix = "type.googleapis.com";
        }
        return typeUrlPrefix + "/ShoppingCartEntryInfo";
    };

    return ShoppingCartEntryInfo;
})();

$root.ShoppingCartEntryResponse = (function() {

    /**
     * Properties of a ShoppingCartEntryResponse.
     * @exports IShoppingCartEntryResponse
     * @interface IShoppingCartEntryResponse
     * @property {Array.<IShoppingCartEntryInfo>|null} [entries] ShoppingCartEntryResponse entries
     */

    /**
     * Constructs a new ShoppingCartEntryResponse.
     * @exports ShoppingCartEntryResponse
     * @classdesc Represents a ShoppingCartEntryResponse.
     * @implements IShoppingCartEntryResponse
     * @constructor
     * @param {IShoppingCartEntryResponse=} [properties] Properties to set
     */
    function ShoppingCartEntryResponse(properties) {
        this.entries = [];
        if (properties)
            for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                if (properties[keys[i]] != null)
                    this[keys[i]] = properties[keys[i]];
    }

    /**
     * ShoppingCartEntryResponse entries.
     * @member {Array.<IShoppingCartEntryInfo>} entries
     * @memberof ShoppingCartEntryResponse
     * @instance
     */
    ShoppingCartEntryResponse.prototype.entries = $util.emptyArray;

    /**
     * Creates a new ShoppingCartEntryResponse instance using the specified properties.
     * @function create
     * @memberof ShoppingCartEntryResponse
     * @static
     * @param {IShoppingCartEntryResponse=} [properties] Properties to set
     * @returns {ShoppingCartEntryResponse} ShoppingCartEntryResponse instance
     */
    ShoppingCartEntryResponse.create = function create(properties) {
        return new ShoppingCartEntryResponse(properties);
    };

    /**
     * Encodes the specified ShoppingCartEntryResponse message. Does not implicitly {@link ShoppingCartEntryResponse.verify|verify} messages.
     * @function encode
     * @memberof ShoppingCartEntryResponse
     * @static
     * @param {IShoppingCartEntryResponse} message ShoppingCartEntryResponse message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    ShoppingCartEntryResponse.encode = function encode(message, writer) {
        if (!writer)
            writer = $Writer.create();
        if (message.entries != null && message.entries.length)
            for (var i = 0; i < message.entries.length; ++i)
                $root.ShoppingCartEntryInfo.encode(message.entries[i], writer.uint32(/* id 1, wireType 2 =*/10).fork()).ldelim();
        return writer;
    };

    /**
     * Encodes the specified ShoppingCartEntryResponse message, length delimited. Does not implicitly {@link ShoppingCartEntryResponse.verify|verify} messages.
     * @function encodeDelimited
     * @memberof ShoppingCartEntryResponse
     * @static
     * @param {IShoppingCartEntryResponse} message ShoppingCartEntryResponse message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    ShoppingCartEntryResponse.encodeDelimited = function encodeDelimited(message, writer) {
        return this.encode(message, writer).ldelim();
    };

    /**
     * Decodes a ShoppingCartEntryResponse message from the specified reader or buffer.
     * @function decode
     * @memberof ShoppingCartEntryResponse
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @param {number} [length] Message length if known beforehand
     * @returns {ShoppingCartEntryResponse} ShoppingCartEntryResponse
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    ShoppingCartEntryResponse.decode = function decode(reader, length, error) {
        if (!(reader instanceof $Reader))
            reader = $Reader.create(reader);
        var end = length === undefined ? reader.len : reader.pos + length, message = new $root.ShoppingCartEntryResponse();
        while (reader.pos < end) {
            var tag = reader.uint32();
            if (tag === error)
                break;
            switch (tag >>> 3) {
            case 1: {
                    if (!(message.entries && message.entries.length))
                        message.entries = [];
                    message.entries.push($root.ShoppingCartEntryInfo.decode(reader, reader.uint32()));
                    break;
                }
            default:
                reader.skipType(tag & 7);
                break;
            }
        }
        return message;
    };

    /**
     * Decodes a ShoppingCartEntryResponse message from the specified reader or buffer, length delimited.
     * @function decodeDelimited
     * @memberof ShoppingCartEntryResponse
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @returns {ShoppingCartEntryResponse} ShoppingCartEntryResponse
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    ShoppingCartEntryResponse.decodeDelimited = function decodeDelimited(reader) {
        if (!(reader instanceof $Reader))
            reader = new $Reader(reader);
        return this.decode(reader, reader.uint32());
    };

    /**
     * Verifies a ShoppingCartEntryResponse message.
     * @function verify
     * @memberof ShoppingCartEntryResponse
     * @static
     * @param {Object.<string,*>} message Plain object to verify
     * @returns {string|null} `null` if valid, otherwise the reason why it is not
     */
    ShoppingCartEntryResponse.verify = function verify(message) {
        if (typeof message !== "object" || message === null)
            return "object expected";
        if (message.entries != null && message.hasOwnProperty("entries")) {
            if (!Array.isArray(message.entries))
                return "entries: array expected";
            for (var i = 0; i < message.entries.length; ++i) {
                var error = $root.ShoppingCartEntryInfo.verify(message.entries[i]);
                if (error)
                    return "entries." + error;
            }
        }
        return null;
    };

    /**
     * Creates a ShoppingCartEntryResponse message from a plain object. Also converts values to their respective internal types.
     * @function fromObject
     * @memberof ShoppingCartEntryResponse
     * @static
     * @param {Object.<string,*>} object Plain object
     * @returns {ShoppingCartEntryResponse} ShoppingCartEntryResponse
     */
    ShoppingCartEntryResponse.fromObject = function fromObject(object) {
        if (object instanceof $root.ShoppingCartEntryResponse)
            return object;
        var message = new $root.ShoppingCartEntryResponse();
        if (object.entries) {
            if (!Array.isArray(object.entries))
                throw TypeError(".ShoppingCartEntryResponse.entries: array expected");
            message.entries = [];
            for (var i = 0; i < object.entries.length; ++i) {
                if (typeof object.entries[i] !== "object")
                    throw TypeError(".ShoppingCartEntryResponse.entries: object expected");
                message.entries[i] = $root.ShoppingCartEntryInfo.fromObject(object.entries[i]);
            }
        }
        return message;
    };

    /**
     * Creates a plain object from a ShoppingCartEntryResponse message. Also converts values to other types if specified.
     * @function toObject
     * @memberof ShoppingCartEntryResponse
     * @static
     * @param {ShoppingCartEntryResponse} message ShoppingCartEntryResponse
     * @param {$protobuf.IConversionOptions} [options] Conversion options
     * @returns {Object.<string,*>} Plain object
     */
    ShoppingCartEntryResponse.toObject = function toObject(message, options) {
        if (!options)
            options = {};
        var object = {};
        if (options.arrays || options.defaults)
            object.entries = [];
        if (message.entries && message.entries.length) {
            object.entries = [];
            for (var j = 0; j < message.entries.length; ++j)
                object.entries[j] = $root.ShoppingCartEntryInfo.toObject(message.entries[j], options);
        }
        return object;
    };

    /**
     * Converts this ShoppingCartEntryResponse to JSON.
     * @function toJSON
     * @memberof ShoppingCartEntryResponse
     * @instance
     * @returns {Object.<string,*>} JSON object
     */
    ShoppingCartEntryResponse.prototype.toJSON = function toJSON() {
        return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
    };

    /**
     * Gets the default type url for ShoppingCartEntryResponse
     * @function getTypeUrl
     * @memberof ShoppingCartEntryResponse
     * @static
     * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
     * @returns {string} The default type url
     */
    ShoppingCartEntryResponse.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
        if (typeUrlPrefix === undefined) {
            typeUrlPrefix = "type.googleapis.com";
        }
        return typeUrlPrefix + "/ShoppingCartEntryResponse";
    };

    return ShoppingCartEntryResponse;
})();

$root.ShoppingCartModifyRequest = (function() {

    /**
     * Properties of a ShoppingCartModifyRequest.
     * @exports IShoppingCartModifyRequest
     * @interface IShoppingCartModifyRequest
     * @property {string|null} [credential] ShoppingCartModifyRequest credential
     * @property {string|null} [entryKey] ShoppingCartModifyRequest entryKey
     * @property {number|null} [amount] ShoppingCartModifyRequest amount
     */

    /**
     * Constructs a new ShoppingCartModifyRequest.
     * @exports ShoppingCartModifyRequest
     * @classdesc Represents a ShoppingCartModifyRequest.
     * @implements IShoppingCartModifyRequest
     * @constructor
     * @param {IShoppingCartModifyRequest=} [properties] Properties to set
     */
    function ShoppingCartModifyRequest(properties) {
        if (properties)
            for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                if (properties[keys[i]] != null)
                    this[keys[i]] = properties[keys[i]];
    }

    /**
     * ShoppingCartModifyRequest credential.
     * @member {string} credential
     * @memberof ShoppingCartModifyRequest
     * @instance
     */
    ShoppingCartModifyRequest.prototype.credential = "";

    /**
     * ShoppingCartModifyRequest entryKey.
     * @member {string} entryKey
     * @memberof ShoppingCartModifyRequest
     * @instance
     */
    ShoppingCartModifyRequest.prototype.entryKey = "";

    /**
     * ShoppingCartModifyRequest amount.
     * @member {number} amount
     * @memberof ShoppingCartModifyRequest
     * @instance
     */
    ShoppingCartModifyRequest.prototype.amount = 0;

    /**
     * Creates a new ShoppingCartModifyRequest instance using the specified properties.
     * @function create
     * @memberof ShoppingCartModifyRequest
     * @static
     * @param {IShoppingCartModifyRequest=} [properties] Properties to set
     * @returns {ShoppingCartModifyRequest} ShoppingCartModifyRequest instance
     */
    ShoppingCartModifyRequest.create = function create(properties) {
        return new ShoppingCartModifyRequest(properties);
    };

    /**
     * Encodes the specified ShoppingCartModifyRequest message. Does not implicitly {@link ShoppingCartModifyRequest.verify|verify} messages.
     * @function encode
     * @memberof ShoppingCartModifyRequest
     * @static
     * @param {IShoppingCartModifyRequest} message ShoppingCartModifyRequest message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    ShoppingCartModifyRequest.encode = function encode(message, writer) {
        if (!writer)
            writer = $Writer.create();
        if (message.credential != null && Object.hasOwnProperty.call(message, "credential"))
            writer.uint32(/* id 1, wireType 2 =*/10).string(message.credential);
        if (message.entryKey != null && Object.hasOwnProperty.call(message, "entryKey"))
            writer.uint32(/* id 2, wireType 2 =*/18).string(message.entryKey);
        if (message.amount != null && Object.hasOwnProperty.call(message, "amount"))
            writer.uint32(/* id 3, wireType 0 =*/24).int32(message.amount);
        return writer;
    };

    /**
     * Encodes the specified ShoppingCartModifyRequest message, length delimited. Does not implicitly {@link ShoppingCartModifyRequest.verify|verify} messages.
     * @function encodeDelimited
     * @memberof ShoppingCartModifyRequest
     * @static
     * @param {IShoppingCartModifyRequest} message ShoppingCartModifyRequest message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    ShoppingCartModifyRequest.encodeDelimited = function encodeDelimited(message, writer) {
        return this.encode(message, writer).ldelim();
    };

    /**
     * Decodes a ShoppingCartModifyRequest message from the specified reader or buffer.
     * @function decode
     * @memberof ShoppingCartModifyRequest
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @param {number} [length] Message length if known beforehand
     * @returns {ShoppingCartModifyRequest} ShoppingCartModifyRequest
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    ShoppingCartModifyRequest.decode = function decode(reader, length, error) {
        if (!(reader instanceof $Reader))
            reader = $Reader.create(reader);
        var end = length === undefined ? reader.len : reader.pos + length, message = new $root.ShoppingCartModifyRequest();
        while (reader.pos < end) {
            var tag = reader.uint32();
            if (tag === error)
                break;
            switch (tag >>> 3) {
            case 1: {
                    message.credential = reader.string();
                    break;
                }
            case 2: {
                    message.entryKey = reader.string();
                    break;
                }
            case 3: {
                    message.amount = reader.int32();
                    break;
                }
            default:
                reader.skipType(tag & 7);
                break;
            }
        }
        return message;
    };

    /**
     * Decodes a ShoppingCartModifyRequest message from the specified reader or buffer, length delimited.
     * @function decodeDelimited
     * @memberof ShoppingCartModifyRequest
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @returns {ShoppingCartModifyRequest} ShoppingCartModifyRequest
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    ShoppingCartModifyRequest.decodeDelimited = function decodeDelimited(reader) {
        if (!(reader instanceof $Reader))
            reader = new $Reader(reader);
        return this.decode(reader, reader.uint32());
    };

    /**
     * Verifies a ShoppingCartModifyRequest message.
     * @function verify
     * @memberof ShoppingCartModifyRequest
     * @static
     * @param {Object.<string,*>} message Plain object to verify
     * @returns {string|null} `null` if valid, otherwise the reason why it is not
     */
    ShoppingCartModifyRequest.verify = function verify(message) {
        if (typeof message !== "object" || message === null)
            return "object expected";
        if (message.credential != null && message.hasOwnProperty("credential"))
            if (!$util.isString(message.credential))
                return "credential: string expected";
        if (message.entryKey != null && message.hasOwnProperty("entryKey"))
            if (!$util.isString(message.entryKey))
                return "entryKey: string expected";
        if (message.amount != null && message.hasOwnProperty("amount"))
            if (!$util.isInteger(message.amount))
                return "amount: integer expected";
        return null;
    };

    /**
     * Creates a ShoppingCartModifyRequest message from a plain object. Also converts values to their respective internal types.
     * @function fromObject
     * @memberof ShoppingCartModifyRequest
     * @static
     * @param {Object.<string,*>} object Plain object
     * @returns {ShoppingCartModifyRequest} ShoppingCartModifyRequest
     */
    ShoppingCartModifyRequest.fromObject = function fromObject(object) {
        if (object instanceof $root.ShoppingCartModifyRequest)
            return object;
        var message = new $root.ShoppingCartModifyRequest();
        if (object.credential != null)
            message.credential = String(object.credential);
        if (object.entryKey != null)
            message.entryKey = String(object.entryKey);
        if (object.amount != null)
            message.amount = object.amount | 0;
        return message;
    };

    /**
     * Creates a plain object from a ShoppingCartModifyRequest message. Also converts values to other types if specified.
     * @function toObject
     * @memberof ShoppingCartModifyRequest
     * @static
     * @param {ShoppingCartModifyRequest} message ShoppingCartModifyRequest
     * @param {$protobuf.IConversionOptions} [options] Conversion options
     * @returns {Object.<string,*>} Plain object
     */
    ShoppingCartModifyRequest.toObject = function toObject(message, options) {
        if (!options)
            options = {};
        var object = {};
        if (options.defaults) {
            object.credential = "";
            object.entryKey = "";
            object.amount = 0;
        }
        if (message.credential != null && message.hasOwnProperty("credential"))
            object.credential = message.credential;
        if (message.entryKey != null && message.hasOwnProperty("entryKey"))
            object.entryKey = message.entryKey;
        if (message.amount != null && message.hasOwnProperty("amount"))
            object.amount = message.amount;
        return object;
    };

    /**
     * Converts this ShoppingCartModifyRequest to JSON.
     * @function toJSON
     * @memberof ShoppingCartModifyRequest
     * @instance
     * @returns {Object.<string,*>} JSON object
     */
    ShoppingCartModifyRequest.prototype.toJSON = function toJSON() {
        return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
    };

    /**
     * Gets the default type url for ShoppingCartModifyRequest
     * @function getTypeUrl
     * @memberof ShoppingCartModifyRequest
     * @static
     * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
     * @returns {string} The default type url
     */
    ShoppingCartModifyRequest.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
        if (typeUrlPrefix === undefined) {
            typeUrlPrefix = "type.googleapis.com";
        }
        return typeUrlPrefix + "/ShoppingCartModifyRequest";
    };

    return ShoppingCartModifyRequest;
})();

$root.ShoppingCartAddRequest = (function() {

    /**
     * Properties of a ShoppingCartAddRequest.
     * @exports IShoppingCartAddRequest
     * @interface IShoppingCartAddRequest
     * @property {string|null} [credential] ShoppingCartAddRequest credential
     * @property {string|null} [specKey] ShoppingCartAddRequest specKey
     * @property {number|null} [amount] ShoppingCartAddRequest amount
     */

    /**
     * Constructs a new ShoppingCartAddRequest.
     * @exports ShoppingCartAddRequest
     * @classdesc Represents a ShoppingCartAddRequest.
     * @implements IShoppingCartAddRequest
     * @constructor
     * @param {IShoppingCartAddRequest=} [properties] Properties to set
     */
    function ShoppingCartAddRequest(properties) {
        if (properties)
            for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                if (properties[keys[i]] != null)
                    this[keys[i]] = properties[keys[i]];
    }

    /**
     * ShoppingCartAddRequest credential.
     * @member {string} credential
     * @memberof ShoppingCartAddRequest
     * @instance
     */
    ShoppingCartAddRequest.prototype.credential = "";

    /**
     * ShoppingCartAddRequest specKey.
     * @member {string} specKey
     * @memberof ShoppingCartAddRequest
     * @instance
     */
    ShoppingCartAddRequest.prototype.specKey = "";

    /**
     * ShoppingCartAddRequest amount.
     * @member {number} amount
     * @memberof ShoppingCartAddRequest
     * @instance
     */
    ShoppingCartAddRequest.prototype.amount = 0;

    /**
     * Creates a new ShoppingCartAddRequest instance using the specified properties.
     * @function create
     * @memberof ShoppingCartAddRequest
     * @static
     * @param {IShoppingCartAddRequest=} [properties] Properties to set
     * @returns {ShoppingCartAddRequest} ShoppingCartAddRequest instance
     */
    ShoppingCartAddRequest.create = function create(properties) {
        return new ShoppingCartAddRequest(properties);
    };

    /**
     * Encodes the specified ShoppingCartAddRequest message. Does not implicitly {@link ShoppingCartAddRequest.verify|verify} messages.
     * @function encode
     * @memberof ShoppingCartAddRequest
     * @static
     * @param {IShoppingCartAddRequest} message ShoppingCartAddRequest message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    ShoppingCartAddRequest.encode = function encode(message, writer) {
        if (!writer)
            writer = $Writer.create();
        if (message.credential != null && Object.hasOwnProperty.call(message, "credential"))
            writer.uint32(/* id 1, wireType 2 =*/10).string(message.credential);
        if (message.specKey != null && Object.hasOwnProperty.call(message, "specKey"))
            writer.uint32(/* id 2, wireType 2 =*/18).string(message.specKey);
        if (message.amount != null && Object.hasOwnProperty.call(message, "amount"))
            writer.uint32(/* id 3, wireType 0 =*/24).uint32(message.amount);
        return writer;
    };

    /**
     * Encodes the specified ShoppingCartAddRequest message, length delimited. Does not implicitly {@link ShoppingCartAddRequest.verify|verify} messages.
     * @function encodeDelimited
     * @memberof ShoppingCartAddRequest
     * @static
     * @param {IShoppingCartAddRequest} message ShoppingCartAddRequest message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    ShoppingCartAddRequest.encodeDelimited = function encodeDelimited(message, writer) {
        return this.encode(message, writer).ldelim();
    };

    /**
     * Decodes a ShoppingCartAddRequest message from the specified reader or buffer.
     * @function decode
     * @memberof ShoppingCartAddRequest
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @param {number} [length] Message length if known beforehand
     * @returns {ShoppingCartAddRequest} ShoppingCartAddRequest
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    ShoppingCartAddRequest.decode = function decode(reader, length, error) {
        if (!(reader instanceof $Reader))
            reader = $Reader.create(reader);
        var end = length === undefined ? reader.len : reader.pos + length, message = new $root.ShoppingCartAddRequest();
        while (reader.pos < end) {
            var tag = reader.uint32();
            if (tag === error)
                break;
            switch (tag >>> 3) {
            case 1: {
                    message.credential = reader.string();
                    break;
                }
            case 2: {
                    message.specKey = reader.string();
                    break;
                }
            case 3: {
                    message.amount = reader.uint32();
                    break;
                }
            default:
                reader.skipType(tag & 7);
                break;
            }
        }
        return message;
    };

    /**
     * Decodes a ShoppingCartAddRequest message from the specified reader or buffer, length delimited.
     * @function decodeDelimited
     * @memberof ShoppingCartAddRequest
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @returns {ShoppingCartAddRequest} ShoppingCartAddRequest
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    ShoppingCartAddRequest.decodeDelimited = function decodeDelimited(reader) {
        if (!(reader instanceof $Reader))
            reader = new $Reader(reader);
        return this.decode(reader, reader.uint32());
    };

    /**
     * Verifies a ShoppingCartAddRequest message.
     * @function verify
     * @memberof ShoppingCartAddRequest
     * @static
     * @param {Object.<string,*>} message Plain object to verify
     * @returns {string|null} `null` if valid, otherwise the reason why it is not
     */
    ShoppingCartAddRequest.verify = function verify(message) {
        if (typeof message !== "object" || message === null)
            return "object expected";
        if (message.credential != null && message.hasOwnProperty("credential"))
            if (!$util.isString(message.credential))
                return "credential: string expected";
        if (message.specKey != null && message.hasOwnProperty("specKey"))
            if (!$util.isString(message.specKey))
                return "specKey: string expected";
        if (message.amount != null && message.hasOwnProperty("amount"))
            if (!$util.isInteger(message.amount))
                return "amount: integer expected";
        return null;
    };

    /**
     * Creates a ShoppingCartAddRequest message from a plain object. Also converts values to their respective internal types.
     * @function fromObject
     * @memberof ShoppingCartAddRequest
     * @static
     * @param {Object.<string,*>} object Plain object
     * @returns {ShoppingCartAddRequest} ShoppingCartAddRequest
     */
    ShoppingCartAddRequest.fromObject = function fromObject(object) {
        if (object instanceof $root.ShoppingCartAddRequest)
            return object;
        var message = new $root.ShoppingCartAddRequest();
        if (object.credential != null)
            message.credential = String(object.credential);
        if (object.specKey != null)
            message.specKey = String(object.specKey);
        if (object.amount != null)
            message.amount = object.amount >>> 0;
        return message;
    };

    /**
     * Creates a plain object from a ShoppingCartAddRequest message. Also converts values to other types if specified.
     * @function toObject
     * @memberof ShoppingCartAddRequest
     * @static
     * @param {ShoppingCartAddRequest} message ShoppingCartAddRequest
     * @param {$protobuf.IConversionOptions} [options] Conversion options
     * @returns {Object.<string,*>} Plain object
     */
    ShoppingCartAddRequest.toObject = function toObject(message, options) {
        if (!options)
            options = {};
        var object = {};
        if (options.defaults) {
            object.credential = "";
            object.specKey = "";
            object.amount = 0;
        }
        if (message.credential != null && message.hasOwnProperty("credential"))
            object.credential = message.credential;
        if (message.specKey != null && message.hasOwnProperty("specKey"))
            object.specKey = message.specKey;
        if (message.amount != null && message.hasOwnProperty("amount"))
            object.amount = message.amount;
        return object;
    };

    /**
     * Converts this ShoppingCartAddRequest to JSON.
     * @function toJSON
     * @memberof ShoppingCartAddRequest
     * @instance
     * @returns {Object.<string,*>} JSON object
     */
    ShoppingCartAddRequest.prototype.toJSON = function toJSON() {
        return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
    };

    /**
     * Gets the default type url for ShoppingCartAddRequest
     * @function getTypeUrl
     * @memberof ShoppingCartAddRequest
     * @static
     * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
     * @returns {string} The default type url
     */
    ShoppingCartAddRequest.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
        if (typeUrlPrefix === undefined) {
            typeUrlPrefix = "type.googleapis.com";
        }
        return typeUrlPrefix + "/ShoppingCartAddRequest";
    };

    return ShoppingCartAddRequest;
})();

$root.ShoppingCartRemoveRequest = (function() {

    /**
     * Properties of a ShoppingCartRemoveRequest.
     * @exports IShoppingCartRemoveRequest
     * @interface IShoppingCartRemoveRequest
     * @property {string|null} [credential] ShoppingCartRemoveRequest credential
     * @property {Array.<string>|null} [entryKey] ShoppingCartRemoveRequest entryKey
     */

    /**
     * Constructs a new ShoppingCartRemoveRequest.
     * @exports ShoppingCartRemoveRequest
     * @classdesc Represents a ShoppingCartRemoveRequest.
     * @implements IShoppingCartRemoveRequest
     * @constructor
     * @param {IShoppingCartRemoveRequest=} [properties] Properties to set
     */
    function ShoppingCartRemoveRequest(properties) {
        this.entryKey = [];
        if (properties)
            for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                if (properties[keys[i]] != null)
                    this[keys[i]] = properties[keys[i]];
    }

    /**
     * ShoppingCartRemoveRequest credential.
     * @member {string} credential
     * @memberof ShoppingCartRemoveRequest
     * @instance
     */
    ShoppingCartRemoveRequest.prototype.credential = "";

    /**
     * ShoppingCartRemoveRequest entryKey.
     * @member {Array.<string>} entryKey
     * @memberof ShoppingCartRemoveRequest
     * @instance
     */
    ShoppingCartRemoveRequest.prototype.entryKey = $util.emptyArray;

    /**
     * Creates a new ShoppingCartRemoveRequest instance using the specified properties.
     * @function create
     * @memberof ShoppingCartRemoveRequest
     * @static
     * @param {IShoppingCartRemoveRequest=} [properties] Properties to set
     * @returns {ShoppingCartRemoveRequest} ShoppingCartRemoveRequest instance
     */
    ShoppingCartRemoveRequest.create = function create(properties) {
        return new ShoppingCartRemoveRequest(properties);
    };

    /**
     * Encodes the specified ShoppingCartRemoveRequest message. Does not implicitly {@link ShoppingCartRemoveRequest.verify|verify} messages.
     * @function encode
     * @memberof ShoppingCartRemoveRequest
     * @static
     * @param {IShoppingCartRemoveRequest} message ShoppingCartRemoveRequest message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    ShoppingCartRemoveRequest.encode = function encode(message, writer) {
        if (!writer)
            writer = $Writer.create();
        if (message.credential != null && Object.hasOwnProperty.call(message, "credential"))
            writer.uint32(/* id 1, wireType 2 =*/10).string(message.credential);
        if (message.entryKey != null && message.entryKey.length)
            for (var i = 0; i < message.entryKey.length; ++i)
                writer.uint32(/* id 2, wireType 2 =*/18).string(message.entryKey[i]);
        return writer;
    };

    /**
     * Encodes the specified ShoppingCartRemoveRequest message, length delimited. Does not implicitly {@link ShoppingCartRemoveRequest.verify|verify} messages.
     * @function encodeDelimited
     * @memberof ShoppingCartRemoveRequest
     * @static
     * @param {IShoppingCartRemoveRequest} message ShoppingCartRemoveRequest message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    ShoppingCartRemoveRequest.encodeDelimited = function encodeDelimited(message, writer) {
        return this.encode(message, writer).ldelim();
    };

    /**
     * Decodes a ShoppingCartRemoveRequest message from the specified reader or buffer.
     * @function decode
     * @memberof ShoppingCartRemoveRequest
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @param {number} [length] Message length if known beforehand
     * @returns {ShoppingCartRemoveRequest} ShoppingCartRemoveRequest
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    ShoppingCartRemoveRequest.decode = function decode(reader, length, error) {
        if (!(reader instanceof $Reader))
            reader = $Reader.create(reader);
        var end = length === undefined ? reader.len : reader.pos + length, message = new $root.ShoppingCartRemoveRequest();
        while (reader.pos < end) {
            var tag = reader.uint32();
            if (tag === error)
                break;
            switch (tag >>> 3) {
            case 1: {
                    message.credential = reader.string();
                    break;
                }
            case 2: {
                    if (!(message.entryKey && message.entryKey.length))
                        message.entryKey = [];
                    message.entryKey.push(reader.string());
                    break;
                }
            default:
                reader.skipType(tag & 7);
                break;
            }
        }
        return message;
    };

    /**
     * Decodes a ShoppingCartRemoveRequest message from the specified reader or buffer, length delimited.
     * @function decodeDelimited
     * @memberof ShoppingCartRemoveRequest
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @returns {ShoppingCartRemoveRequest} ShoppingCartRemoveRequest
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    ShoppingCartRemoveRequest.decodeDelimited = function decodeDelimited(reader) {
        if (!(reader instanceof $Reader))
            reader = new $Reader(reader);
        return this.decode(reader, reader.uint32());
    };

    /**
     * Verifies a ShoppingCartRemoveRequest message.
     * @function verify
     * @memberof ShoppingCartRemoveRequest
     * @static
     * @param {Object.<string,*>} message Plain object to verify
     * @returns {string|null} `null` if valid, otherwise the reason why it is not
     */
    ShoppingCartRemoveRequest.verify = function verify(message) {
        if (typeof message !== "object" || message === null)
            return "object expected";
        if (message.credential != null && message.hasOwnProperty("credential"))
            if (!$util.isString(message.credential))
                return "credential: string expected";
        if (message.entryKey != null && message.hasOwnProperty("entryKey")) {
            if (!Array.isArray(message.entryKey))
                return "entryKey: array expected";
            for (var i = 0; i < message.entryKey.length; ++i)
                if (!$util.isString(message.entryKey[i]))
                    return "entryKey: string[] expected";
        }
        return null;
    };

    /**
     * Creates a ShoppingCartRemoveRequest message from a plain object. Also converts values to their respective internal types.
     * @function fromObject
     * @memberof ShoppingCartRemoveRequest
     * @static
     * @param {Object.<string,*>} object Plain object
     * @returns {ShoppingCartRemoveRequest} ShoppingCartRemoveRequest
     */
    ShoppingCartRemoveRequest.fromObject = function fromObject(object) {
        if (object instanceof $root.ShoppingCartRemoveRequest)
            return object;
        var message = new $root.ShoppingCartRemoveRequest();
        if (object.credential != null)
            message.credential = String(object.credential);
        if (object.entryKey) {
            if (!Array.isArray(object.entryKey))
                throw TypeError(".ShoppingCartRemoveRequest.entryKey: array expected");
            message.entryKey = [];
            for (var i = 0; i < object.entryKey.length; ++i)
                message.entryKey[i] = String(object.entryKey[i]);
        }
        return message;
    };

    /**
     * Creates a plain object from a ShoppingCartRemoveRequest message. Also converts values to other types if specified.
     * @function toObject
     * @memberof ShoppingCartRemoveRequest
     * @static
     * @param {ShoppingCartRemoveRequest} message ShoppingCartRemoveRequest
     * @param {$protobuf.IConversionOptions} [options] Conversion options
     * @returns {Object.<string,*>} Plain object
     */
    ShoppingCartRemoveRequest.toObject = function toObject(message, options) {
        if (!options)
            options = {};
        var object = {};
        if (options.arrays || options.defaults)
            object.entryKey = [];
        if (options.defaults)
            object.credential = "";
        if (message.credential != null && message.hasOwnProperty("credential"))
            object.credential = message.credential;
        if (message.entryKey && message.entryKey.length) {
            object.entryKey = [];
            for (var j = 0; j < message.entryKey.length; ++j)
                object.entryKey[j] = message.entryKey[j];
        }
        return object;
    };

    /**
     * Converts this ShoppingCartRemoveRequest to JSON.
     * @function toJSON
     * @memberof ShoppingCartRemoveRequest
     * @instance
     * @returns {Object.<string,*>} JSON object
     */
    ShoppingCartRemoveRequest.prototype.toJSON = function toJSON() {
        return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
    };

    /**
     * Gets the default type url for ShoppingCartRemoveRequest
     * @function getTypeUrl
     * @memberof ShoppingCartRemoveRequest
     * @static
     * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
     * @returns {string} The default type url
     */
    ShoppingCartRemoveRequest.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
        if (typeUrlPrefix === undefined) {
            typeUrlPrefix = "type.googleapis.com";
        }
        return typeUrlPrefix + "/ShoppingCartRemoveRequest";
    };

    return ShoppingCartRemoveRequest;
})();

$root.UserCredential = (function() {

    /**
     * Properties of a UserCredential.
     * @exports IUserCredential
     * @interface IUserCredential
     * @property {string|null} [openID] UserCredential openID
     * @property {string|null} [userID] UserCredential userID
     */

    /**
     * Constructs a new UserCredential.
     * @exports UserCredential
     * @classdesc Represents a UserCredential.
     * @implements IUserCredential
     * @constructor
     * @param {IUserCredential=} [properties] Properties to set
     */
    function UserCredential(properties) {
        if (properties)
            for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                if (properties[keys[i]] != null)
                    this[keys[i]] = properties[keys[i]];
    }

    /**
     * UserCredential openID.
     * @member {string} openID
     * @memberof UserCredential
     * @instance
     */
    UserCredential.prototype.openID = "";

    /**
     * UserCredential userID.
     * @member {string} userID
     * @memberof UserCredential
     * @instance
     */
    UserCredential.prototype.userID = "";

    /**
     * Creates a new UserCredential instance using the specified properties.
     * @function create
     * @memberof UserCredential
     * @static
     * @param {IUserCredential=} [properties] Properties to set
     * @returns {UserCredential} UserCredential instance
     */
    UserCredential.create = function create(properties) {
        return new UserCredential(properties);
    };

    /**
     * Encodes the specified UserCredential message. Does not implicitly {@link UserCredential.verify|verify} messages.
     * @function encode
     * @memberof UserCredential
     * @static
     * @param {IUserCredential} message UserCredential message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    UserCredential.encode = function encode(message, writer) {
        if (!writer)
            writer = $Writer.create();
        if (message.openID != null && Object.hasOwnProperty.call(message, "openID"))
            writer.uint32(/* id 1, wireType 2 =*/10).string(message.openID);
        if (message.userID != null && Object.hasOwnProperty.call(message, "userID"))
            writer.uint32(/* id 3, wireType 2 =*/26).string(message.userID);
        return writer;
    };

    /**
     * Encodes the specified UserCredential message, length delimited. Does not implicitly {@link UserCredential.verify|verify} messages.
     * @function encodeDelimited
     * @memberof UserCredential
     * @static
     * @param {IUserCredential} message UserCredential message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    UserCredential.encodeDelimited = function encodeDelimited(message, writer) {
        return this.encode(message, writer).ldelim();
    };

    /**
     * Decodes a UserCredential message from the specified reader or buffer.
     * @function decode
     * @memberof UserCredential
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @param {number} [length] Message length if known beforehand
     * @returns {UserCredential} UserCredential
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    UserCredential.decode = function decode(reader, length, error) {
        if (!(reader instanceof $Reader))
            reader = $Reader.create(reader);
        var end = length === undefined ? reader.len : reader.pos + length, message = new $root.UserCredential();
        while (reader.pos < end) {
            var tag = reader.uint32();
            if (tag === error)
                break;
            switch (tag >>> 3) {
            case 1: {
                    message.openID = reader.string();
                    break;
                }
            case 3: {
                    message.userID = reader.string();
                    break;
                }
            default:
                reader.skipType(tag & 7);
                break;
            }
        }
        return message;
    };

    /**
     * Decodes a UserCredential message from the specified reader or buffer, length delimited.
     * @function decodeDelimited
     * @memberof UserCredential
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @returns {UserCredential} UserCredential
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    UserCredential.decodeDelimited = function decodeDelimited(reader) {
        if (!(reader instanceof $Reader))
            reader = new $Reader(reader);
        return this.decode(reader, reader.uint32());
    };

    /**
     * Verifies a UserCredential message.
     * @function verify
     * @memberof UserCredential
     * @static
     * @param {Object.<string,*>} message Plain object to verify
     * @returns {string|null} `null` if valid, otherwise the reason why it is not
     */
    UserCredential.verify = function verify(message) {
        if (typeof message !== "object" || message === null)
            return "object expected";
        if (message.openID != null && message.hasOwnProperty("openID"))
            if (!$util.isString(message.openID))
                return "openID: string expected";
        if (message.userID != null && message.hasOwnProperty("userID"))
            if (!$util.isString(message.userID))
                return "userID: string expected";
        return null;
    };

    /**
     * Creates a UserCredential message from a plain object. Also converts values to their respective internal types.
     * @function fromObject
     * @memberof UserCredential
     * @static
     * @param {Object.<string,*>} object Plain object
     * @returns {UserCredential} UserCredential
     */
    UserCredential.fromObject = function fromObject(object) {
        if (object instanceof $root.UserCredential)
            return object;
        var message = new $root.UserCredential();
        if (object.openID != null)
            message.openID = String(object.openID);
        if (object.userID != null)
            message.userID = String(object.userID);
        return message;
    };

    /**
     * Creates a plain object from a UserCredential message. Also converts values to other types if specified.
     * @function toObject
     * @memberof UserCredential
     * @static
     * @param {UserCredential} message UserCredential
     * @param {$protobuf.IConversionOptions} [options] Conversion options
     * @returns {Object.<string,*>} Plain object
     */
    UserCredential.toObject = function toObject(message, options) {
        if (!options)
            options = {};
        var object = {};
        if (options.defaults) {
            object.openID = "";
            object.userID = "";
        }
        if (message.openID != null && message.hasOwnProperty("openID"))
            object.openID = message.openID;
        if (message.userID != null && message.hasOwnProperty("userID"))
            object.userID = message.userID;
        return object;
    };

    /**
     * Converts this UserCredential to JSON.
     * @function toJSON
     * @memberof UserCredential
     * @instance
     * @returns {Object.<string,*>} JSON object
     */
    UserCredential.prototype.toJSON = function toJSON() {
        return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
    };

    /**
     * Gets the default type url for UserCredential
     * @function getTypeUrl
     * @memberof UserCredential
     * @static
     * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
     * @returns {string} The default type url
     */
    UserCredential.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
        if (typeUrlPrefix === undefined) {
            typeUrlPrefix = "type.googleapis.com";
        }
        return typeUrlPrefix + "/UserCredential";
    };

    return UserCredential;
})();

/**
 * LoginState enum.
 * @exports LoginState
 * @enum {number}
 * @property {number} SUCCEEDED=0 SUCCEEDED value
 * @property {number} FAILED=1 FAILED value
 * @property {number} NOT_ACTIVATED=2 NOT_ACTIVATED value
 */
$root.LoginState = (function() {
    var valuesById = {}, values = Object.create(valuesById);
    values[valuesById[0] = "SUCCEEDED"] = 0;
    values[valuesById[1] = "FAILED"] = 1;
    values[valuesById[2] = "NOT_ACTIVATED"] = 2;
    return values;
})();

$root.UserLoginResponse = (function() {

    /**
     * Properties of a UserLoginResponse.
     * @exports IUserLoginResponse
     * @interface IUserLoginResponse
     * @property {LoginState|null} [status] UserLoginResponse status
     * @property {string|null} [credential] UserLoginResponse credential
     * @property {boolean|null} [remember] UserLoginResponse remember
     */

    /**
     * Constructs a new UserLoginResponse.
     * @exports UserLoginResponse
     * @classdesc Represents a UserLoginResponse.
     * @implements IUserLoginResponse
     * @constructor
     * @param {IUserLoginResponse=} [properties] Properties to set
     */
    function UserLoginResponse(properties) {
        if (properties)
            for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                if (properties[keys[i]] != null)
                    this[keys[i]] = properties[keys[i]];
    }

    /**
     * UserLoginResponse status.
     * @member {LoginState} status
     * @memberof UserLoginResponse
     * @instance
     */
    UserLoginResponse.prototype.status = 0;

    /**
     * UserLoginResponse credential.
     * @member {string} credential
     * @memberof UserLoginResponse
     * @instance
     */
    UserLoginResponse.prototype.credential = "";

    /**
     * UserLoginResponse remember.
     * @member {boolean} remember
     * @memberof UserLoginResponse
     * @instance
     */
    UserLoginResponse.prototype.remember = false;

    /**
     * Creates a new UserLoginResponse instance using the specified properties.
     * @function create
     * @memberof UserLoginResponse
     * @static
     * @param {IUserLoginResponse=} [properties] Properties to set
     * @returns {UserLoginResponse} UserLoginResponse instance
     */
    UserLoginResponse.create = function create(properties) {
        return new UserLoginResponse(properties);
    };

    /**
     * Encodes the specified UserLoginResponse message. Does not implicitly {@link UserLoginResponse.verify|verify} messages.
     * @function encode
     * @memberof UserLoginResponse
     * @static
     * @param {IUserLoginResponse} message UserLoginResponse message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    UserLoginResponse.encode = function encode(message, writer) {
        if (!writer)
            writer = $Writer.create();
        if (message.status != null && Object.hasOwnProperty.call(message, "status"))
            writer.uint32(/* id 1, wireType 0 =*/8).int32(message.status);
        if (message.credential != null && Object.hasOwnProperty.call(message, "credential"))
            writer.uint32(/* id 2, wireType 2 =*/18).string(message.credential);
        if (message.remember != null && Object.hasOwnProperty.call(message, "remember"))
            writer.uint32(/* id 3, wireType 0 =*/24).bool(message.remember);
        return writer;
    };

    /**
     * Encodes the specified UserLoginResponse message, length delimited. Does not implicitly {@link UserLoginResponse.verify|verify} messages.
     * @function encodeDelimited
     * @memberof UserLoginResponse
     * @static
     * @param {IUserLoginResponse} message UserLoginResponse message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    UserLoginResponse.encodeDelimited = function encodeDelimited(message, writer) {
        return this.encode(message, writer).ldelim();
    };

    /**
     * Decodes a UserLoginResponse message from the specified reader or buffer.
     * @function decode
     * @memberof UserLoginResponse
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @param {number} [length] Message length if known beforehand
     * @returns {UserLoginResponse} UserLoginResponse
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    UserLoginResponse.decode = function decode(reader, length, error) {
        if (!(reader instanceof $Reader))
            reader = $Reader.create(reader);
        var end = length === undefined ? reader.len : reader.pos + length, message = new $root.UserLoginResponse();
        while (reader.pos < end) {
            var tag = reader.uint32();
            if (tag === error)
                break;
            switch (tag >>> 3) {
            case 1: {
                    message.status = reader.int32();
                    break;
                }
            case 2: {
                    message.credential = reader.string();
                    break;
                }
            case 3: {
                    message.remember = reader.bool();
                    break;
                }
            default:
                reader.skipType(tag & 7);
                break;
            }
        }
        return message;
    };

    /**
     * Decodes a UserLoginResponse message from the specified reader or buffer, length delimited.
     * @function decodeDelimited
     * @memberof UserLoginResponse
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @returns {UserLoginResponse} UserLoginResponse
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    UserLoginResponse.decodeDelimited = function decodeDelimited(reader) {
        if (!(reader instanceof $Reader))
            reader = new $Reader(reader);
        return this.decode(reader, reader.uint32());
    };

    /**
     * Verifies a UserLoginResponse message.
     * @function verify
     * @memberof UserLoginResponse
     * @static
     * @param {Object.<string,*>} message Plain object to verify
     * @returns {string|null} `null` if valid, otherwise the reason why it is not
     */
    UserLoginResponse.verify = function verify(message) {
        if (typeof message !== "object" || message === null)
            return "object expected";
        if (message.status != null && message.hasOwnProperty("status"))
            switch (message.status) {
            default:
                return "status: enum value expected";
            case 0:
            case 1:
            case 2:
                break;
            }
        if (message.credential != null && message.hasOwnProperty("credential"))
            if (!$util.isString(message.credential))
                return "credential: string expected";
        if (message.remember != null && message.hasOwnProperty("remember"))
            if (typeof message.remember !== "boolean")
                return "remember: boolean expected";
        return null;
    };

    /**
     * Creates a UserLoginResponse message from a plain object. Also converts values to their respective internal types.
     * @function fromObject
     * @memberof UserLoginResponse
     * @static
     * @param {Object.<string,*>} object Plain object
     * @returns {UserLoginResponse} UserLoginResponse
     */
    UserLoginResponse.fromObject = function fromObject(object) {
        if (object instanceof $root.UserLoginResponse)
            return object;
        var message = new $root.UserLoginResponse();
        switch (object.status) {
        default:
            if (typeof object.status === "number") {
                message.status = object.status;
                break;
            }
            break;
        case "SUCCEEDED":
        case 0:
            message.status = 0;
            break;
        case "FAILED":
        case 1:
            message.status = 1;
            break;
        case "NOT_ACTIVATED":
        case 2:
            message.status = 2;
            break;
        }
        if (object.credential != null)
            message.credential = String(object.credential);
        if (object.remember != null)
            message.remember = Boolean(object.remember);
        return message;
    };

    /**
     * Creates a plain object from a UserLoginResponse message. Also converts values to other types if specified.
     * @function toObject
     * @memberof UserLoginResponse
     * @static
     * @param {UserLoginResponse} message UserLoginResponse
     * @param {$protobuf.IConversionOptions} [options] Conversion options
     * @returns {Object.<string,*>} Plain object
     */
    UserLoginResponse.toObject = function toObject(message, options) {
        if (!options)
            options = {};
        var object = {};
        if (options.defaults) {
            object.status = options.enums === String ? "SUCCEEDED" : 0;
            object.credential = "";
            object.remember = false;
        }
        if (message.status != null && message.hasOwnProperty("status"))
            object.status = options.enums === String ? $root.LoginState[message.status] === undefined ? message.status : $root.LoginState[message.status] : message.status;
        if (message.credential != null && message.hasOwnProperty("credential"))
            object.credential = message.credential;
        if (message.remember != null && message.hasOwnProperty("remember"))
            object.remember = message.remember;
        return object;
    };

    /**
     * Converts this UserLoginResponse to JSON.
     * @function toJSON
     * @memberof UserLoginResponse
     * @instance
     * @returns {Object.<string,*>} JSON object
     */
    UserLoginResponse.prototype.toJSON = function toJSON() {
        return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
    };

    /**
     * Gets the default type url for UserLoginResponse
     * @function getTypeUrl
     * @memberof UserLoginResponse
     * @static
     * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
     * @returns {string} The default type url
     */
    UserLoginResponse.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
        if (typeUrlPrefix === undefined) {
            typeUrlPrefix = "type.googleapis.com";
        }
        return typeUrlPrefix + "/UserLoginResponse";
    };

    return UserLoginResponse;
})();

$root.UserBindRequest = (function() {

    /**
     * Properties of a UserBindRequest.
     * @exports IUserBindRequest
     * @interface IUserBindRequest
     * @property {string|null} [credential] UserBindRequest credential
     * @property {string|null} [requestUUID] UserBindRequest requestUUID
     * @property {string|null} [nickName] UserBindRequest nickName
     * @property {boolean|null} [remember] UserBindRequest remember
     */

    /**
     * Constructs a new UserBindRequest.
     * @exports UserBindRequest
     * @classdesc Represents a UserBindRequest.
     * @implements IUserBindRequest
     * @constructor
     * @param {IUserBindRequest=} [properties] Properties to set
     */
    function UserBindRequest(properties) {
        if (properties)
            for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                if (properties[keys[i]] != null)
                    this[keys[i]] = properties[keys[i]];
    }

    /**
     * UserBindRequest credential.
     * @member {string} credential
     * @memberof UserBindRequest
     * @instance
     */
    UserBindRequest.prototype.credential = "";

    /**
     * UserBindRequest requestUUID.
     * @member {string} requestUUID
     * @memberof UserBindRequest
     * @instance
     */
    UserBindRequest.prototype.requestUUID = "";

    /**
     * UserBindRequest nickName.
     * @member {string} nickName
     * @memberof UserBindRequest
     * @instance
     */
    UserBindRequest.prototype.nickName = "";

    /**
     * UserBindRequest remember.
     * @member {boolean} remember
     * @memberof UserBindRequest
     * @instance
     */
    UserBindRequest.prototype.remember = false;

    /**
     * Creates a new UserBindRequest instance using the specified properties.
     * @function create
     * @memberof UserBindRequest
     * @static
     * @param {IUserBindRequest=} [properties] Properties to set
     * @returns {UserBindRequest} UserBindRequest instance
     */
    UserBindRequest.create = function create(properties) {
        return new UserBindRequest(properties);
    };

    /**
     * Encodes the specified UserBindRequest message. Does not implicitly {@link UserBindRequest.verify|verify} messages.
     * @function encode
     * @memberof UserBindRequest
     * @static
     * @param {IUserBindRequest} message UserBindRequest message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    UserBindRequest.encode = function encode(message, writer) {
        if (!writer)
            writer = $Writer.create();
        if (message.credential != null && Object.hasOwnProperty.call(message, "credential"))
            writer.uint32(/* id 1, wireType 2 =*/10).string(message.credential);
        if (message.requestUUID != null && Object.hasOwnProperty.call(message, "requestUUID"))
            writer.uint32(/* id 2, wireType 2 =*/18).string(message.requestUUID);
        if (message.nickName != null && Object.hasOwnProperty.call(message, "nickName"))
            writer.uint32(/* id 3, wireType 2 =*/26).string(message.nickName);
        if (message.remember != null && Object.hasOwnProperty.call(message, "remember"))
            writer.uint32(/* id 4, wireType 0 =*/32).bool(message.remember);
        return writer;
    };

    /**
     * Encodes the specified UserBindRequest message, length delimited. Does not implicitly {@link UserBindRequest.verify|verify} messages.
     * @function encodeDelimited
     * @memberof UserBindRequest
     * @static
     * @param {IUserBindRequest} message UserBindRequest message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    UserBindRequest.encodeDelimited = function encodeDelimited(message, writer) {
        return this.encode(message, writer).ldelim();
    };

    /**
     * Decodes a UserBindRequest message from the specified reader or buffer.
     * @function decode
     * @memberof UserBindRequest
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @param {number} [length] Message length if known beforehand
     * @returns {UserBindRequest} UserBindRequest
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    UserBindRequest.decode = function decode(reader, length, error) {
        if (!(reader instanceof $Reader))
            reader = $Reader.create(reader);
        var end = length === undefined ? reader.len : reader.pos + length, message = new $root.UserBindRequest();
        while (reader.pos < end) {
            var tag = reader.uint32();
            if (tag === error)
                break;
            switch (tag >>> 3) {
            case 1: {
                    message.credential = reader.string();
                    break;
                }
            case 2: {
                    message.requestUUID = reader.string();
                    break;
                }
            case 3: {
                    message.nickName = reader.string();
                    break;
                }
            case 4: {
                    message.remember = reader.bool();
                    break;
                }
            default:
                reader.skipType(tag & 7);
                break;
            }
        }
        return message;
    };

    /**
     * Decodes a UserBindRequest message from the specified reader or buffer, length delimited.
     * @function decodeDelimited
     * @memberof UserBindRequest
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @returns {UserBindRequest} UserBindRequest
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    UserBindRequest.decodeDelimited = function decodeDelimited(reader) {
        if (!(reader instanceof $Reader))
            reader = new $Reader(reader);
        return this.decode(reader, reader.uint32());
    };

    /**
     * Verifies a UserBindRequest message.
     * @function verify
     * @memberof UserBindRequest
     * @static
     * @param {Object.<string,*>} message Plain object to verify
     * @returns {string|null} `null` if valid, otherwise the reason why it is not
     */
    UserBindRequest.verify = function verify(message) {
        if (typeof message !== "object" || message === null)
            return "object expected";
        if (message.credential != null && message.hasOwnProperty("credential"))
            if (!$util.isString(message.credential))
                return "credential: string expected";
        if (message.requestUUID != null && message.hasOwnProperty("requestUUID"))
            if (!$util.isString(message.requestUUID))
                return "requestUUID: string expected";
        if (message.nickName != null && message.hasOwnProperty("nickName"))
            if (!$util.isString(message.nickName))
                return "nickName: string expected";
        if (message.remember != null && message.hasOwnProperty("remember"))
            if (typeof message.remember !== "boolean")
                return "remember: boolean expected";
        return null;
    };

    /**
     * Creates a UserBindRequest message from a plain object. Also converts values to their respective internal types.
     * @function fromObject
     * @memberof UserBindRequest
     * @static
     * @param {Object.<string,*>} object Plain object
     * @returns {UserBindRequest} UserBindRequest
     */
    UserBindRequest.fromObject = function fromObject(object) {
        if (object instanceof $root.UserBindRequest)
            return object;
        var message = new $root.UserBindRequest();
        if (object.credential != null)
            message.credential = String(object.credential);
        if (object.requestUUID != null)
            message.requestUUID = String(object.requestUUID);
        if (object.nickName != null)
            message.nickName = String(object.nickName);
        if (object.remember != null)
            message.remember = Boolean(object.remember);
        return message;
    };

    /**
     * Creates a plain object from a UserBindRequest message. Also converts values to other types if specified.
     * @function toObject
     * @memberof UserBindRequest
     * @static
     * @param {UserBindRequest} message UserBindRequest
     * @param {$protobuf.IConversionOptions} [options] Conversion options
     * @returns {Object.<string,*>} Plain object
     */
    UserBindRequest.toObject = function toObject(message, options) {
        if (!options)
            options = {};
        var object = {};
        if (options.defaults) {
            object.credential = "";
            object.requestUUID = "";
            object.nickName = "";
            object.remember = false;
        }
        if (message.credential != null && message.hasOwnProperty("credential"))
            object.credential = message.credential;
        if (message.requestUUID != null && message.hasOwnProperty("requestUUID"))
            object.requestUUID = message.requestUUID;
        if (message.nickName != null && message.hasOwnProperty("nickName"))
            object.nickName = message.nickName;
        if (message.remember != null && message.hasOwnProperty("remember"))
            object.remember = message.remember;
        return object;
    };

    /**
     * Converts this UserBindRequest to JSON.
     * @function toJSON
     * @memberof UserBindRequest
     * @instance
     * @returns {Object.<string,*>} JSON object
     */
    UserBindRequest.prototype.toJSON = function toJSON() {
        return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
    };

    /**
     * Gets the default type url for UserBindRequest
     * @function getTypeUrl
     * @memberof UserBindRequest
     * @static
     * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
     * @returns {string} The default type url
     */
    UserBindRequest.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
        if (typeUrlPrefix === undefined) {
            typeUrlPrefix = "type.googleapis.com";
        }
        return typeUrlPrefix + "/UserBindRequest";
    };

    return UserBindRequest;
})();

$root.UserAddressCreateRequest = (function() {

    /**
     * Properties of a UserAddressCreateRequest.
     * @exports IUserAddressCreateRequest
     * @interface IUserAddressCreateRequest
     * @property {string|null} [credential] UserAddressCreateRequest credential
     * @property {string|null} [address] UserAddressCreateRequest address
     */

    /**
     * Constructs a new UserAddressCreateRequest.
     * @exports UserAddressCreateRequest
     * @classdesc Represents a UserAddressCreateRequest.
     * @implements IUserAddressCreateRequest
     * @constructor
     * @param {IUserAddressCreateRequest=} [properties] Properties to set
     */
    function UserAddressCreateRequest(properties) {
        if (properties)
            for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                if (properties[keys[i]] != null)
                    this[keys[i]] = properties[keys[i]];
    }

    /**
     * UserAddressCreateRequest credential.
     * @member {string} credential
     * @memberof UserAddressCreateRequest
     * @instance
     */
    UserAddressCreateRequest.prototype.credential = "";

    /**
     * UserAddressCreateRequest address.
     * @member {string} address
     * @memberof UserAddressCreateRequest
     * @instance
     */
    UserAddressCreateRequest.prototype.address = "";

    /**
     * Creates a new UserAddressCreateRequest instance using the specified properties.
     * @function create
     * @memberof UserAddressCreateRequest
     * @static
     * @param {IUserAddressCreateRequest=} [properties] Properties to set
     * @returns {UserAddressCreateRequest} UserAddressCreateRequest instance
     */
    UserAddressCreateRequest.create = function create(properties) {
        return new UserAddressCreateRequest(properties);
    };

    /**
     * Encodes the specified UserAddressCreateRequest message. Does not implicitly {@link UserAddressCreateRequest.verify|verify} messages.
     * @function encode
     * @memberof UserAddressCreateRequest
     * @static
     * @param {IUserAddressCreateRequest} message UserAddressCreateRequest message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    UserAddressCreateRequest.encode = function encode(message, writer) {
        if (!writer)
            writer = $Writer.create();
        if (message.credential != null && Object.hasOwnProperty.call(message, "credential"))
            writer.uint32(/* id 1, wireType 2 =*/10).string(message.credential);
        if (message.address != null && Object.hasOwnProperty.call(message, "address"))
            writer.uint32(/* id 2, wireType 2 =*/18).string(message.address);
        return writer;
    };

    /**
     * Encodes the specified UserAddressCreateRequest message, length delimited. Does not implicitly {@link UserAddressCreateRequest.verify|verify} messages.
     * @function encodeDelimited
     * @memberof UserAddressCreateRequest
     * @static
     * @param {IUserAddressCreateRequest} message UserAddressCreateRequest message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    UserAddressCreateRequest.encodeDelimited = function encodeDelimited(message, writer) {
        return this.encode(message, writer).ldelim();
    };

    /**
     * Decodes a UserAddressCreateRequest message from the specified reader or buffer.
     * @function decode
     * @memberof UserAddressCreateRequest
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @param {number} [length] Message length if known beforehand
     * @returns {UserAddressCreateRequest} UserAddressCreateRequest
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    UserAddressCreateRequest.decode = function decode(reader, length, error) {
        if (!(reader instanceof $Reader))
            reader = $Reader.create(reader);
        var end = length === undefined ? reader.len : reader.pos + length, message = new $root.UserAddressCreateRequest();
        while (reader.pos < end) {
            var tag = reader.uint32();
            if (tag === error)
                break;
            switch (tag >>> 3) {
            case 1: {
                    message.credential = reader.string();
                    break;
                }
            case 2: {
                    message.address = reader.string();
                    break;
                }
            default:
                reader.skipType(tag & 7);
                break;
            }
        }
        return message;
    };

    /**
     * Decodes a UserAddressCreateRequest message from the specified reader or buffer, length delimited.
     * @function decodeDelimited
     * @memberof UserAddressCreateRequest
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @returns {UserAddressCreateRequest} UserAddressCreateRequest
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    UserAddressCreateRequest.decodeDelimited = function decodeDelimited(reader) {
        if (!(reader instanceof $Reader))
            reader = new $Reader(reader);
        return this.decode(reader, reader.uint32());
    };

    /**
     * Verifies a UserAddressCreateRequest message.
     * @function verify
     * @memberof UserAddressCreateRequest
     * @static
     * @param {Object.<string,*>} message Plain object to verify
     * @returns {string|null} `null` if valid, otherwise the reason why it is not
     */
    UserAddressCreateRequest.verify = function verify(message) {
        if (typeof message !== "object" || message === null)
            return "object expected";
        if (message.credential != null && message.hasOwnProperty("credential"))
            if (!$util.isString(message.credential))
                return "credential: string expected";
        if (message.address != null && message.hasOwnProperty("address"))
            if (!$util.isString(message.address))
                return "address: string expected";
        return null;
    };

    /**
     * Creates a UserAddressCreateRequest message from a plain object. Also converts values to their respective internal types.
     * @function fromObject
     * @memberof UserAddressCreateRequest
     * @static
     * @param {Object.<string,*>} object Plain object
     * @returns {UserAddressCreateRequest} UserAddressCreateRequest
     */
    UserAddressCreateRequest.fromObject = function fromObject(object) {
        if (object instanceof $root.UserAddressCreateRequest)
            return object;
        var message = new $root.UserAddressCreateRequest();
        if (object.credential != null)
            message.credential = String(object.credential);
        if (object.address != null)
            message.address = String(object.address);
        return message;
    };

    /**
     * Creates a plain object from a UserAddressCreateRequest message. Also converts values to other types if specified.
     * @function toObject
     * @memberof UserAddressCreateRequest
     * @static
     * @param {UserAddressCreateRequest} message UserAddressCreateRequest
     * @param {$protobuf.IConversionOptions} [options] Conversion options
     * @returns {Object.<string,*>} Plain object
     */
    UserAddressCreateRequest.toObject = function toObject(message, options) {
        if (!options)
            options = {};
        var object = {};
        if (options.defaults) {
            object.credential = "";
            object.address = "";
        }
        if (message.credential != null && message.hasOwnProperty("credential"))
            object.credential = message.credential;
        if (message.address != null && message.hasOwnProperty("address"))
            object.address = message.address;
        return object;
    };

    /**
     * Converts this UserAddressCreateRequest to JSON.
     * @function toJSON
     * @memberof UserAddressCreateRequest
     * @instance
     * @returns {Object.<string,*>} JSON object
     */
    UserAddressCreateRequest.prototype.toJSON = function toJSON() {
        return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
    };

    /**
     * Gets the default type url for UserAddressCreateRequest
     * @function getTypeUrl
     * @memberof UserAddressCreateRequest
     * @static
     * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
     * @returns {string} The default type url
     */
    UserAddressCreateRequest.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
        if (typeUrlPrefix === undefined) {
            typeUrlPrefix = "type.googleapis.com";
        }
        return typeUrlPrefix + "/UserAddressCreateRequest";
    };

    return UserAddressCreateRequest;
})();

$root.UserAddressCreateResponse = (function() {

    /**
     * Properties of a UserAddressCreateResponse.
     * @exports IUserAddressCreateResponse
     * @interface IUserAddressCreateResponse
     * @property {string|null} [addressKey] UserAddressCreateResponse addressKey
     */

    /**
     * Constructs a new UserAddressCreateResponse.
     * @exports UserAddressCreateResponse
     * @classdesc Represents a UserAddressCreateResponse.
     * @implements IUserAddressCreateResponse
     * @constructor
     * @param {IUserAddressCreateResponse=} [properties] Properties to set
     */
    function UserAddressCreateResponse(properties) {
        if (properties)
            for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                if (properties[keys[i]] != null)
                    this[keys[i]] = properties[keys[i]];
    }

    /**
     * UserAddressCreateResponse addressKey.
     * @member {string} addressKey
     * @memberof UserAddressCreateResponse
     * @instance
     */
    UserAddressCreateResponse.prototype.addressKey = "";

    /**
     * Creates a new UserAddressCreateResponse instance using the specified properties.
     * @function create
     * @memberof UserAddressCreateResponse
     * @static
     * @param {IUserAddressCreateResponse=} [properties] Properties to set
     * @returns {UserAddressCreateResponse} UserAddressCreateResponse instance
     */
    UserAddressCreateResponse.create = function create(properties) {
        return new UserAddressCreateResponse(properties);
    };

    /**
     * Encodes the specified UserAddressCreateResponse message. Does not implicitly {@link UserAddressCreateResponse.verify|verify} messages.
     * @function encode
     * @memberof UserAddressCreateResponse
     * @static
     * @param {IUserAddressCreateResponse} message UserAddressCreateResponse message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    UserAddressCreateResponse.encode = function encode(message, writer) {
        if (!writer)
            writer = $Writer.create();
        if (message.addressKey != null && Object.hasOwnProperty.call(message, "addressKey"))
            writer.uint32(/* id 1, wireType 2 =*/10).string(message.addressKey);
        return writer;
    };

    /**
     * Encodes the specified UserAddressCreateResponse message, length delimited. Does not implicitly {@link UserAddressCreateResponse.verify|verify} messages.
     * @function encodeDelimited
     * @memberof UserAddressCreateResponse
     * @static
     * @param {IUserAddressCreateResponse} message UserAddressCreateResponse message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    UserAddressCreateResponse.encodeDelimited = function encodeDelimited(message, writer) {
        return this.encode(message, writer).ldelim();
    };

    /**
     * Decodes a UserAddressCreateResponse message from the specified reader or buffer.
     * @function decode
     * @memberof UserAddressCreateResponse
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @param {number} [length] Message length if known beforehand
     * @returns {UserAddressCreateResponse} UserAddressCreateResponse
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    UserAddressCreateResponse.decode = function decode(reader, length, error) {
        if (!(reader instanceof $Reader))
            reader = $Reader.create(reader);
        var end = length === undefined ? reader.len : reader.pos + length, message = new $root.UserAddressCreateResponse();
        while (reader.pos < end) {
            var tag = reader.uint32();
            if (tag === error)
                break;
            switch (tag >>> 3) {
            case 1: {
                    message.addressKey = reader.string();
                    break;
                }
            default:
                reader.skipType(tag & 7);
                break;
            }
        }
        return message;
    };

    /**
     * Decodes a UserAddressCreateResponse message from the specified reader or buffer, length delimited.
     * @function decodeDelimited
     * @memberof UserAddressCreateResponse
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @returns {UserAddressCreateResponse} UserAddressCreateResponse
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    UserAddressCreateResponse.decodeDelimited = function decodeDelimited(reader) {
        if (!(reader instanceof $Reader))
            reader = new $Reader(reader);
        return this.decode(reader, reader.uint32());
    };

    /**
     * Verifies a UserAddressCreateResponse message.
     * @function verify
     * @memberof UserAddressCreateResponse
     * @static
     * @param {Object.<string,*>} message Plain object to verify
     * @returns {string|null} `null` if valid, otherwise the reason why it is not
     */
    UserAddressCreateResponse.verify = function verify(message) {
        if (typeof message !== "object" || message === null)
            return "object expected";
        if (message.addressKey != null && message.hasOwnProperty("addressKey"))
            if (!$util.isString(message.addressKey))
                return "addressKey: string expected";
        return null;
    };

    /**
     * Creates a UserAddressCreateResponse message from a plain object. Also converts values to their respective internal types.
     * @function fromObject
     * @memberof UserAddressCreateResponse
     * @static
     * @param {Object.<string,*>} object Plain object
     * @returns {UserAddressCreateResponse} UserAddressCreateResponse
     */
    UserAddressCreateResponse.fromObject = function fromObject(object) {
        if (object instanceof $root.UserAddressCreateResponse)
            return object;
        var message = new $root.UserAddressCreateResponse();
        if (object.addressKey != null)
            message.addressKey = String(object.addressKey);
        return message;
    };

    /**
     * Creates a plain object from a UserAddressCreateResponse message. Also converts values to other types if specified.
     * @function toObject
     * @memberof UserAddressCreateResponse
     * @static
     * @param {UserAddressCreateResponse} message UserAddressCreateResponse
     * @param {$protobuf.IConversionOptions} [options] Conversion options
     * @returns {Object.<string,*>} Plain object
     */
    UserAddressCreateResponse.toObject = function toObject(message, options) {
        if (!options)
            options = {};
        var object = {};
        if (options.defaults)
            object.addressKey = "";
        if (message.addressKey != null && message.hasOwnProperty("addressKey"))
            object.addressKey = message.addressKey;
        return object;
    };

    /**
     * Converts this UserAddressCreateResponse to JSON.
     * @function toJSON
     * @memberof UserAddressCreateResponse
     * @instance
     * @returns {Object.<string,*>} JSON object
     */
    UserAddressCreateResponse.prototype.toJSON = function toJSON() {
        return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
    };

    /**
     * Gets the default type url for UserAddressCreateResponse
     * @function getTypeUrl
     * @memberof UserAddressCreateResponse
     * @static
     * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
     * @returns {string} The default type url
     */
    UserAddressCreateResponse.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
        if (typeUrlPrefix === undefined) {
            typeUrlPrefix = "type.googleapis.com";
        }
        return typeUrlPrefix + "/UserAddressCreateResponse";
    };

    return UserAddressCreateResponse;
})();

$root.UserAddressRemoveRequest = (function() {

    /**
     * Properties of a UserAddressRemoveRequest.
     * @exports IUserAddressRemoveRequest
     * @interface IUserAddressRemoveRequest
     * @property {string|null} [credential] UserAddressRemoveRequest credential
     * @property {string|null} [addressKey] UserAddressRemoveRequest addressKey
     */

    /**
     * Constructs a new UserAddressRemoveRequest.
     * @exports UserAddressRemoveRequest
     * @classdesc Represents a UserAddressRemoveRequest.
     * @implements IUserAddressRemoveRequest
     * @constructor
     * @param {IUserAddressRemoveRequest=} [properties] Properties to set
     */
    function UserAddressRemoveRequest(properties) {
        if (properties)
            for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                if (properties[keys[i]] != null)
                    this[keys[i]] = properties[keys[i]];
    }

    /**
     * UserAddressRemoveRequest credential.
     * @member {string} credential
     * @memberof UserAddressRemoveRequest
     * @instance
     */
    UserAddressRemoveRequest.prototype.credential = "";

    /**
     * UserAddressRemoveRequest addressKey.
     * @member {string} addressKey
     * @memberof UserAddressRemoveRequest
     * @instance
     */
    UserAddressRemoveRequest.prototype.addressKey = "";

    /**
     * Creates a new UserAddressRemoveRequest instance using the specified properties.
     * @function create
     * @memberof UserAddressRemoveRequest
     * @static
     * @param {IUserAddressRemoveRequest=} [properties] Properties to set
     * @returns {UserAddressRemoveRequest} UserAddressRemoveRequest instance
     */
    UserAddressRemoveRequest.create = function create(properties) {
        return new UserAddressRemoveRequest(properties);
    };

    /**
     * Encodes the specified UserAddressRemoveRequest message. Does not implicitly {@link UserAddressRemoveRequest.verify|verify} messages.
     * @function encode
     * @memberof UserAddressRemoveRequest
     * @static
     * @param {IUserAddressRemoveRequest} message UserAddressRemoveRequest message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    UserAddressRemoveRequest.encode = function encode(message, writer) {
        if (!writer)
            writer = $Writer.create();
        if (message.credential != null && Object.hasOwnProperty.call(message, "credential"))
            writer.uint32(/* id 1, wireType 2 =*/10).string(message.credential);
        if (message.addressKey != null && Object.hasOwnProperty.call(message, "addressKey"))
            writer.uint32(/* id 2, wireType 2 =*/18).string(message.addressKey);
        return writer;
    };

    /**
     * Encodes the specified UserAddressRemoveRequest message, length delimited. Does not implicitly {@link UserAddressRemoveRequest.verify|verify} messages.
     * @function encodeDelimited
     * @memberof UserAddressRemoveRequest
     * @static
     * @param {IUserAddressRemoveRequest} message UserAddressRemoveRequest message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    UserAddressRemoveRequest.encodeDelimited = function encodeDelimited(message, writer) {
        return this.encode(message, writer).ldelim();
    };

    /**
     * Decodes a UserAddressRemoveRequest message from the specified reader or buffer.
     * @function decode
     * @memberof UserAddressRemoveRequest
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @param {number} [length] Message length if known beforehand
     * @returns {UserAddressRemoveRequest} UserAddressRemoveRequest
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    UserAddressRemoveRequest.decode = function decode(reader, length, error) {
        if (!(reader instanceof $Reader))
            reader = $Reader.create(reader);
        var end = length === undefined ? reader.len : reader.pos + length, message = new $root.UserAddressRemoveRequest();
        while (reader.pos < end) {
            var tag = reader.uint32();
            if (tag === error)
                break;
            switch (tag >>> 3) {
            case 1: {
                    message.credential = reader.string();
                    break;
                }
            case 2: {
                    message.addressKey = reader.string();
                    break;
                }
            default:
                reader.skipType(tag & 7);
                break;
            }
        }
        return message;
    };

    /**
     * Decodes a UserAddressRemoveRequest message from the specified reader or buffer, length delimited.
     * @function decodeDelimited
     * @memberof UserAddressRemoveRequest
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @returns {UserAddressRemoveRequest} UserAddressRemoveRequest
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    UserAddressRemoveRequest.decodeDelimited = function decodeDelimited(reader) {
        if (!(reader instanceof $Reader))
            reader = new $Reader(reader);
        return this.decode(reader, reader.uint32());
    };

    /**
     * Verifies a UserAddressRemoveRequest message.
     * @function verify
     * @memberof UserAddressRemoveRequest
     * @static
     * @param {Object.<string,*>} message Plain object to verify
     * @returns {string|null} `null` if valid, otherwise the reason why it is not
     */
    UserAddressRemoveRequest.verify = function verify(message) {
        if (typeof message !== "object" || message === null)
            return "object expected";
        if (message.credential != null && message.hasOwnProperty("credential"))
            if (!$util.isString(message.credential))
                return "credential: string expected";
        if (message.addressKey != null && message.hasOwnProperty("addressKey"))
            if (!$util.isString(message.addressKey))
                return "addressKey: string expected";
        return null;
    };

    /**
     * Creates a UserAddressRemoveRequest message from a plain object. Also converts values to their respective internal types.
     * @function fromObject
     * @memberof UserAddressRemoveRequest
     * @static
     * @param {Object.<string,*>} object Plain object
     * @returns {UserAddressRemoveRequest} UserAddressRemoveRequest
     */
    UserAddressRemoveRequest.fromObject = function fromObject(object) {
        if (object instanceof $root.UserAddressRemoveRequest)
            return object;
        var message = new $root.UserAddressRemoveRequest();
        if (object.credential != null)
            message.credential = String(object.credential);
        if (object.addressKey != null)
            message.addressKey = String(object.addressKey);
        return message;
    };

    /**
     * Creates a plain object from a UserAddressRemoveRequest message. Also converts values to other types if specified.
     * @function toObject
     * @memberof UserAddressRemoveRequest
     * @static
     * @param {UserAddressRemoveRequest} message UserAddressRemoveRequest
     * @param {$protobuf.IConversionOptions} [options] Conversion options
     * @returns {Object.<string,*>} Plain object
     */
    UserAddressRemoveRequest.toObject = function toObject(message, options) {
        if (!options)
            options = {};
        var object = {};
        if (options.defaults) {
            object.credential = "";
            object.addressKey = "";
        }
        if (message.credential != null && message.hasOwnProperty("credential"))
            object.credential = message.credential;
        if (message.addressKey != null && message.hasOwnProperty("addressKey"))
            object.addressKey = message.addressKey;
        return object;
    };

    /**
     * Converts this UserAddressRemoveRequest to JSON.
     * @function toJSON
     * @memberof UserAddressRemoveRequest
     * @instance
     * @returns {Object.<string,*>} JSON object
     */
    UserAddressRemoveRequest.prototype.toJSON = function toJSON() {
        return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
    };

    /**
     * Gets the default type url for UserAddressRemoveRequest
     * @function getTypeUrl
     * @memberof UserAddressRemoveRequest
     * @static
     * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
     * @returns {string} The default type url
     */
    UserAddressRemoveRequest.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
        if (typeUrlPrefix === undefined) {
            typeUrlPrefix = "type.googleapis.com";
        }
        return typeUrlPrefix + "/UserAddressRemoveRequest";
    };

    return UserAddressRemoveRequest;
})();

$root.UserAddressModifyRequest = (function() {

    /**
     * Properties of a UserAddressModifyRequest.
     * @exports IUserAddressModifyRequest
     * @interface IUserAddressModifyRequest
     * @property {string|null} [credential] UserAddressModifyRequest credential
     * @property {string|null} [addressKey] UserAddressModifyRequest addressKey
     * @property {string|null} [address] UserAddressModifyRequest address
     */

    /**
     * Constructs a new UserAddressModifyRequest.
     * @exports UserAddressModifyRequest
     * @classdesc Represents a UserAddressModifyRequest.
     * @implements IUserAddressModifyRequest
     * @constructor
     * @param {IUserAddressModifyRequest=} [properties] Properties to set
     */
    function UserAddressModifyRequest(properties) {
        if (properties)
            for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                if (properties[keys[i]] != null)
                    this[keys[i]] = properties[keys[i]];
    }

    /**
     * UserAddressModifyRequest credential.
     * @member {string} credential
     * @memberof UserAddressModifyRequest
     * @instance
     */
    UserAddressModifyRequest.prototype.credential = "";

    /**
     * UserAddressModifyRequest addressKey.
     * @member {string} addressKey
     * @memberof UserAddressModifyRequest
     * @instance
     */
    UserAddressModifyRequest.prototype.addressKey = "";

    /**
     * UserAddressModifyRequest address.
     * @member {string} address
     * @memberof UserAddressModifyRequest
     * @instance
     */
    UserAddressModifyRequest.prototype.address = "";

    /**
     * Creates a new UserAddressModifyRequest instance using the specified properties.
     * @function create
     * @memberof UserAddressModifyRequest
     * @static
     * @param {IUserAddressModifyRequest=} [properties] Properties to set
     * @returns {UserAddressModifyRequest} UserAddressModifyRequest instance
     */
    UserAddressModifyRequest.create = function create(properties) {
        return new UserAddressModifyRequest(properties);
    };

    /**
     * Encodes the specified UserAddressModifyRequest message. Does not implicitly {@link UserAddressModifyRequest.verify|verify} messages.
     * @function encode
     * @memberof UserAddressModifyRequest
     * @static
     * @param {IUserAddressModifyRequest} message UserAddressModifyRequest message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    UserAddressModifyRequest.encode = function encode(message, writer) {
        if (!writer)
            writer = $Writer.create();
        if (message.credential != null && Object.hasOwnProperty.call(message, "credential"))
            writer.uint32(/* id 1, wireType 2 =*/10).string(message.credential);
        if (message.addressKey != null && Object.hasOwnProperty.call(message, "addressKey"))
            writer.uint32(/* id 2, wireType 2 =*/18).string(message.addressKey);
        if (message.address != null && Object.hasOwnProperty.call(message, "address"))
            writer.uint32(/* id 3, wireType 2 =*/26).string(message.address);
        return writer;
    };

    /**
     * Encodes the specified UserAddressModifyRequest message, length delimited. Does not implicitly {@link UserAddressModifyRequest.verify|verify} messages.
     * @function encodeDelimited
     * @memberof UserAddressModifyRequest
     * @static
     * @param {IUserAddressModifyRequest} message UserAddressModifyRequest message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    UserAddressModifyRequest.encodeDelimited = function encodeDelimited(message, writer) {
        return this.encode(message, writer).ldelim();
    };

    /**
     * Decodes a UserAddressModifyRequest message from the specified reader or buffer.
     * @function decode
     * @memberof UserAddressModifyRequest
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @param {number} [length] Message length if known beforehand
     * @returns {UserAddressModifyRequest} UserAddressModifyRequest
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    UserAddressModifyRequest.decode = function decode(reader, length, error) {
        if (!(reader instanceof $Reader))
            reader = $Reader.create(reader);
        var end = length === undefined ? reader.len : reader.pos + length, message = new $root.UserAddressModifyRequest();
        while (reader.pos < end) {
            var tag = reader.uint32();
            if (tag === error)
                break;
            switch (tag >>> 3) {
            case 1: {
                    message.credential = reader.string();
                    break;
                }
            case 2: {
                    message.addressKey = reader.string();
                    break;
                }
            case 3: {
                    message.address = reader.string();
                    break;
                }
            default:
                reader.skipType(tag & 7);
                break;
            }
        }
        return message;
    };

    /**
     * Decodes a UserAddressModifyRequest message from the specified reader or buffer, length delimited.
     * @function decodeDelimited
     * @memberof UserAddressModifyRequest
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @returns {UserAddressModifyRequest} UserAddressModifyRequest
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    UserAddressModifyRequest.decodeDelimited = function decodeDelimited(reader) {
        if (!(reader instanceof $Reader))
            reader = new $Reader(reader);
        return this.decode(reader, reader.uint32());
    };

    /**
     * Verifies a UserAddressModifyRequest message.
     * @function verify
     * @memberof UserAddressModifyRequest
     * @static
     * @param {Object.<string,*>} message Plain object to verify
     * @returns {string|null} `null` if valid, otherwise the reason why it is not
     */
    UserAddressModifyRequest.verify = function verify(message) {
        if (typeof message !== "object" || message === null)
            return "object expected";
        if (message.credential != null && message.hasOwnProperty("credential"))
            if (!$util.isString(message.credential))
                return "credential: string expected";
        if (message.addressKey != null && message.hasOwnProperty("addressKey"))
            if (!$util.isString(message.addressKey))
                return "addressKey: string expected";
        if (message.address != null && message.hasOwnProperty("address"))
            if (!$util.isString(message.address))
                return "address: string expected";
        return null;
    };

    /**
     * Creates a UserAddressModifyRequest message from a plain object. Also converts values to their respective internal types.
     * @function fromObject
     * @memberof UserAddressModifyRequest
     * @static
     * @param {Object.<string,*>} object Plain object
     * @returns {UserAddressModifyRequest} UserAddressModifyRequest
     */
    UserAddressModifyRequest.fromObject = function fromObject(object) {
        if (object instanceof $root.UserAddressModifyRequest)
            return object;
        var message = new $root.UserAddressModifyRequest();
        if (object.credential != null)
            message.credential = String(object.credential);
        if (object.addressKey != null)
            message.addressKey = String(object.addressKey);
        if (object.address != null)
            message.address = String(object.address);
        return message;
    };

    /**
     * Creates a plain object from a UserAddressModifyRequest message. Also converts values to other types if specified.
     * @function toObject
     * @memberof UserAddressModifyRequest
     * @static
     * @param {UserAddressModifyRequest} message UserAddressModifyRequest
     * @param {$protobuf.IConversionOptions} [options] Conversion options
     * @returns {Object.<string,*>} Plain object
     */
    UserAddressModifyRequest.toObject = function toObject(message, options) {
        if (!options)
            options = {};
        var object = {};
        if (options.defaults) {
            object.credential = "";
            object.addressKey = "";
            object.address = "";
        }
        if (message.credential != null && message.hasOwnProperty("credential"))
            object.credential = message.credential;
        if (message.addressKey != null && message.hasOwnProperty("addressKey"))
            object.addressKey = message.addressKey;
        if (message.address != null && message.hasOwnProperty("address"))
            object.address = message.address;
        return object;
    };

    /**
     * Converts this UserAddressModifyRequest to JSON.
     * @function toJSON
     * @memberof UserAddressModifyRequest
     * @instance
     * @returns {Object.<string,*>} JSON object
     */
    UserAddressModifyRequest.prototype.toJSON = function toJSON() {
        return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
    };

    /**
     * Gets the default type url for UserAddressModifyRequest
     * @function getTypeUrl
     * @memberof UserAddressModifyRequest
     * @static
     * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
     * @returns {string} The default type url
     */
    UserAddressModifyRequest.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
        if (typeUrlPrefix === undefined) {
            typeUrlPrefix = "type.googleapis.com";
        }
        return typeUrlPrefix + "/UserAddressModifyRequest";
    };

    return UserAddressModifyRequest;
})();

$root.UserAddress = (function() {

    /**
     * Properties of a UserAddress.
     * @exports IUserAddress
     * @interface IUserAddress
     * @property {string|null} [addressKey] UserAddress addressKey
     * @property {string|null} [addressText] UserAddress addressText
     */

    /**
     * Constructs a new UserAddress.
     * @exports UserAddress
     * @classdesc Represents a UserAddress.
     * @implements IUserAddress
     * @constructor
     * @param {IUserAddress=} [properties] Properties to set
     */
    function UserAddress(properties) {
        if (properties)
            for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                if (properties[keys[i]] != null)
                    this[keys[i]] = properties[keys[i]];
    }

    /**
     * UserAddress addressKey.
     * @member {string} addressKey
     * @memberof UserAddress
     * @instance
     */
    UserAddress.prototype.addressKey = "";

    /**
     * UserAddress addressText.
     * @member {string} addressText
     * @memberof UserAddress
     * @instance
     */
    UserAddress.prototype.addressText = "";

    /**
     * Creates a new UserAddress instance using the specified properties.
     * @function create
     * @memberof UserAddress
     * @static
     * @param {IUserAddress=} [properties] Properties to set
     * @returns {UserAddress} UserAddress instance
     */
    UserAddress.create = function create(properties) {
        return new UserAddress(properties);
    };

    /**
     * Encodes the specified UserAddress message. Does not implicitly {@link UserAddress.verify|verify} messages.
     * @function encode
     * @memberof UserAddress
     * @static
     * @param {IUserAddress} message UserAddress message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    UserAddress.encode = function encode(message, writer) {
        if (!writer)
            writer = $Writer.create();
        if (message.addressKey != null && Object.hasOwnProperty.call(message, "addressKey"))
            writer.uint32(/* id 1, wireType 2 =*/10).string(message.addressKey);
        if (message.addressText != null && Object.hasOwnProperty.call(message, "addressText"))
            writer.uint32(/* id 2, wireType 2 =*/18).string(message.addressText);
        return writer;
    };

    /**
     * Encodes the specified UserAddress message, length delimited. Does not implicitly {@link UserAddress.verify|verify} messages.
     * @function encodeDelimited
     * @memberof UserAddress
     * @static
     * @param {IUserAddress} message UserAddress message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    UserAddress.encodeDelimited = function encodeDelimited(message, writer) {
        return this.encode(message, writer).ldelim();
    };

    /**
     * Decodes a UserAddress message from the specified reader or buffer.
     * @function decode
     * @memberof UserAddress
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @param {number} [length] Message length if known beforehand
     * @returns {UserAddress} UserAddress
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    UserAddress.decode = function decode(reader, length, error) {
        if (!(reader instanceof $Reader))
            reader = $Reader.create(reader);
        var end = length === undefined ? reader.len : reader.pos + length, message = new $root.UserAddress();
        while (reader.pos < end) {
            var tag = reader.uint32();
            if (tag === error)
                break;
            switch (tag >>> 3) {
            case 1: {
                    message.addressKey = reader.string();
                    break;
                }
            case 2: {
                    message.addressText = reader.string();
                    break;
                }
            default:
                reader.skipType(tag & 7);
                break;
            }
        }
        return message;
    };

    /**
     * Decodes a UserAddress message from the specified reader or buffer, length delimited.
     * @function decodeDelimited
     * @memberof UserAddress
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @returns {UserAddress} UserAddress
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    UserAddress.decodeDelimited = function decodeDelimited(reader) {
        if (!(reader instanceof $Reader))
            reader = new $Reader(reader);
        return this.decode(reader, reader.uint32());
    };

    /**
     * Verifies a UserAddress message.
     * @function verify
     * @memberof UserAddress
     * @static
     * @param {Object.<string,*>} message Plain object to verify
     * @returns {string|null} `null` if valid, otherwise the reason why it is not
     */
    UserAddress.verify = function verify(message) {
        if (typeof message !== "object" || message === null)
            return "object expected";
        if (message.addressKey != null && message.hasOwnProperty("addressKey"))
            if (!$util.isString(message.addressKey))
                return "addressKey: string expected";
        if (message.addressText != null && message.hasOwnProperty("addressText"))
            if (!$util.isString(message.addressText))
                return "addressText: string expected";
        return null;
    };

    /**
     * Creates a UserAddress message from a plain object. Also converts values to their respective internal types.
     * @function fromObject
     * @memberof UserAddress
     * @static
     * @param {Object.<string,*>} object Plain object
     * @returns {UserAddress} UserAddress
     */
    UserAddress.fromObject = function fromObject(object) {
        if (object instanceof $root.UserAddress)
            return object;
        var message = new $root.UserAddress();
        if (object.addressKey != null)
            message.addressKey = String(object.addressKey);
        if (object.addressText != null)
            message.addressText = String(object.addressText);
        return message;
    };

    /**
     * Creates a plain object from a UserAddress message. Also converts values to other types if specified.
     * @function toObject
     * @memberof UserAddress
     * @static
     * @param {UserAddress} message UserAddress
     * @param {$protobuf.IConversionOptions} [options] Conversion options
     * @returns {Object.<string,*>} Plain object
     */
    UserAddress.toObject = function toObject(message, options) {
        if (!options)
            options = {};
        var object = {};
        if (options.defaults) {
            object.addressKey = "";
            object.addressText = "";
        }
        if (message.addressKey != null && message.hasOwnProperty("addressKey"))
            object.addressKey = message.addressKey;
        if (message.addressText != null && message.hasOwnProperty("addressText"))
            object.addressText = message.addressText;
        return object;
    };

    /**
     * Converts this UserAddress to JSON.
     * @function toJSON
     * @memberof UserAddress
     * @instance
     * @returns {Object.<string,*>} JSON object
     */
    UserAddress.prototype.toJSON = function toJSON() {
        return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
    };

    /**
     * Gets the default type url for UserAddress
     * @function getTypeUrl
     * @memberof UserAddress
     * @static
     * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
     * @returns {string} The default type url
     */
    UserAddress.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
        if (typeUrlPrefix === undefined) {
            typeUrlPrefix = "type.googleapis.com";
        }
        return typeUrlPrefix + "/UserAddress";
    };

    return UserAddress;
})();

$root.UserResourceRequest = (function() {

    /**
     * Properties of a UserResourceRequest.
     * @exports IUserResourceRequest
     * @interface IUserResourceRequest
     * @property {string|null} [credential] UserResourceRequest credential
     */

    /**
     * Constructs a new UserResourceRequest.
     * @exports UserResourceRequest
     * @classdesc Represents a UserResourceRequest.
     * @implements IUserResourceRequest
     * @constructor
     * @param {IUserResourceRequest=} [properties] Properties to set
     */
    function UserResourceRequest(properties) {
        if (properties)
            for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                if (properties[keys[i]] != null)
                    this[keys[i]] = properties[keys[i]];
    }

    /**
     * UserResourceRequest credential.
     * @member {string} credential
     * @memberof UserResourceRequest
     * @instance
     */
    UserResourceRequest.prototype.credential = "";

    /**
     * Creates a new UserResourceRequest instance using the specified properties.
     * @function create
     * @memberof UserResourceRequest
     * @static
     * @param {IUserResourceRequest=} [properties] Properties to set
     * @returns {UserResourceRequest} UserResourceRequest instance
     */
    UserResourceRequest.create = function create(properties) {
        return new UserResourceRequest(properties);
    };

    /**
     * Encodes the specified UserResourceRequest message. Does not implicitly {@link UserResourceRequest.verify|verify} messages.
     * @function encode
     * @memberof UserResourceRequest
     * @static
     * @param {IUserResourceRequest} message UserResourceRequest message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    UserResourceRequest.encode = function encode(message, writer) {
        if (!writer)
            writer = $Writer.create();
        if (message.credential != null && Object.hasOwnProperty.call(message, "credential"))
            writer.uint32(/* id 1, wireType 2 =*/10).string(message.credential);
        return writer;
    };

    /**
     * Encodes the specified UserResourceRequest message, length delimited. Does not implicitly {@link UserResourceRequest.verify|verify} messages.
     * @function encodeDelimited
     * @memberof UserResourceRequest
     * @static
     * @param {IUserResourceRequest} message UserResourceRequest message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    UserResourceRequest.encodeDelimited = function encodeDelimited(message, writer) {
        return this.encode(message, writer).ldelim();
    };

    /**
     * Decodes a UserResourceRequest message from the specified reader or buffer.
     * @function decode
     * @memberof UserResourceRequest
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @param {number} [length] Message length if known beforehand
     * @returns {UserResourceRequest} UserResourceRequest
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    UserResourceRequest.decode = function decode(reader, length, error) {
        if (!(reader instanceof $Reader))
            reader = $Reader.create(reader);
        var end = length === undefined ? reader.len : reader.pos + length, message = new $root.UserResourceRequest();
        while (reader.pos < end) {
            var tag = reader.uint32();
            if (tag === error)
                break;
            switch (tag >>> 3) {
            case 1: {
                    message.credential = reader.string();
                    break;
                }
            default:
                reader.skipType(tag & 7);
                break;
            }
        }
        return message;
    };

    /**
     * Decodes a UserResourceRequest message from the specified reader or buffer, length delimited.
     * @function decodeDelimited
     * @memberof UserResourceRequest
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @returns {UserResourceRequest} UserResourceRequest
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    UserResourceRequest.decodeDelimited = function decodeDelimited(reader) {
        if (!(reader instanceof $Reader))
            reader = new $Reader(reader);
        return this.decode(reader, reader.uint32());
    };

    /**
     * Verifies a UserResourceRequest message.
     * @function verify
     * @memberof UserResourceRequest
     * @static
     * @param {Object.<string,*>} message Plain object to verify
     * @returns {string|null} `null` if valid, otherwise the reason why it is not
     */
    UserResourceRequest.verify = function verify(message) {
        if (typeof message !== "object" || message === null)
            return "object expected";
        if (message.credential != null && message.hasOwnProperty("credential"))
            if (!$util.isString(message.credential))
                return "credential: string expected";
        return null;
    };

    /**
     * Creates a UserResourceRequest message from a plain object. Also converts values to their respective internal types.
     * @function fromObject
     * @memberof UserResourceRequest
     * @static
     * @param {Object.<string,*>} object Plain object
     * @returns {UserResourceRequest} UserResourceRequest
     */
    UserResourceRequest.fromObject = function fromObject(object) {
        if (object instanceof $root.UserResourceRequest)
            return object;
        var message = new $root.UserResourceRequest();
        if (object.credential != null)
            message.credential = String(object.credential);
        return message;
    };

    /**
     * Creates a plain object from a UserResourceRequest message. Also converts values to other types if specified.
     * @function toObject
     * @memberof UserResourceRequest
     * @static
     * @param {UserResourceRequest} message UserResourceRequest
     * @param {$protobuf.IConversionOptions} [options] Conversion options
     * @returns {Object.<string,*>} Plain object
     */
    UserResourceRequest.toObject = function toObject(message, options) {
        if (!options)
            options = {};
        var object = {};
        if (options.defaults)
            object.credential = "";
        if (message.credential != null && message.hasOwnProperty("credential"))
            object.credential = message.credential;
        return object;
    };

    /**
     * Converts this UserResourceRequest to JSON.
     * @function toJSON
     * @memberof UserResourceRequest
     * @instance
     * @returns {Object.<string,*>} JSON object
     */
    UserResourceRequest.prototype.toJSON = function toJSON() {
        return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
    };

    /**
     * Gets the default type url for UserResourceRequest
     * @function getTypeUrl
     * @memberof UserResourceRequest
     * @static
     * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
     * @returns {string} The default type url
     */
    UserResourceRequest.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
        if (typeUrlPrefix === undefined) {
            typeUrlPrefix = "type.googleapis.com";
        }
        return typeUrlPrefix + "/UserResourceRequest";
    };

    return UserResourceRequest;
})();

$root.UserAddressResponse = (function() {

    /**
     * Properties of a UserAddressResponse.
     * @exports IUserAddressResponse
     * @interface IUserAddressResponse
     * @property {Array.<IUserAddress>|null} [addresses] UserAddressResponse addresses
     */

    /**
     * Constructs a new UserAddressResponse.
     * @exports UserAddressResponse
     * @classdesc Represents a UserAddressResponse.
     * @implements IUserAddressResponse
     * @constructor
     * @param {IUserAddressResponse=} [properties] Properties to set
     */
    function UserAddressResponse(properties) {
        this.addresses = [];
        if (properties)
            for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                if (properties[keys[i]] != null)
                    this[keys[i]] = properties[keys[i]];
    }

    /**
     * UserAddressResponse addresses.
     * @member {Array.<IUserAddress>} addresses
     * @memberof UserAddressResponse
     * @instance
     */
    UserAddressResponse.prototype.addresses = $util.emptyArray;

    /**
     * Creates a new UserAddressResponse instance using the specified properties.
     * @function create
     * @memberof UserAddressResponse
     * @static
     * @param {IUserAddressResponse=} [properties] Properties to set
     * @returns {UserAddressResponse} UserAddressResponse instance
     */
    UserAddressResponse.create = function create(properties) {
        return new UserAddressResponse(properties);
    };

    /**
     * Encodes the specified UserAddressResponse message. Does not implicitly {@link UserAddressResponse.verify|verify} messages.
     * @function encode
     * @memberof UserAddressResponse
     * @static
     * @param {IUserAddressResponse} message UserAddressResponse message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    UserAddressResponse.encode = function encode(message, writer) {
        if (!writer)
            writer = $Writer.create();
        if (message.addresses != null && message.addresses.length)
            for (var i = 0; i < message.addresses.length; ++i)
                $root.UserAddress.encode(message.addresses[i], writer.uint32(/* id 1, wireType 2 =*/10).fork()).ldelim();
        return writer;
    };

    /**
     * Encodes the specified UserAddressResponse message, length delimited. Does not implicitly {@link UserAddressResponse.verify|verify} messages.
     * @function encodeDelimited
     * @memberof UserAddressResponse
     * @static
     * @param {IUserAddressResponse} message UserAddressResponse message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    UserAddressResponse.encodeDelimited = function encodeDelimited(message, writer) {
        return this.encode(message, writer).ldelim();
    };

    /**
     * Decodes a UserAddressResponse message from the specified reader or buffer.
     * @function decode
     * @memberof UserAddressResponse
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @param {number} [length] Message length if known beforehand
     * @returns {UserAddressResponse} UserAddressResponse
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    UserAddressResponse.decode = function decode(reader, length, error) {
        if (!(reader instanceof $Reader))
            reader = $Reader.create(reader);
        var end = length === undefined ? reader.len : reader.pos + length, message = new $root.UserAddressResponse();
        while (reader.pos < end) {
            var tag = reader.uint32();
            if (tag === error)
                break;
            switch (tag >>> 3) {
            case 1: {
                    if (!(message.addresses && message.addresses.length))
                        message.addresses = [];
                    message.addresses.push($root.UserAddress.decode(reader, reader.uint32()));
                    break;
                }
            default:
                reader.skipType(tag & 7);
                break;
            }
        }
        return message;
    };

    /**
     * Decodes a UserAddressResponse message from the specified reader or buffer, length delimited.
     * @function decodeDelimited
     * @memberof UserAddressResponse
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @returns {UserAddressResponse} UserAddressResponse
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    UserAddressResponse.decodeDelimited = function decodeDelimited(reader) {
        if (!(reader instanceof $Reader))
            reader = new $Reader(reader);
        return this.decode(reader, reader.uint32());
    };

    /**
     * Verifies a UserAddressResponse message.
     * @function verify
     * @memberof UserAddressResponse
     * @static
     * @param {Object.<string,*>} message Plain object to verify
     * @returns {string|null} `null` if valid, otherwise the reason why it is not
     */
    UserAddressResponse.verify = function verify(message) {
        if (typeof message !== "object" || message === null)
            return "object expected";
        if (message.addresses != null && message.hasOwnProperty("addresses")) {
            if (!Array.isArray(message.addresses))
                return "addresses: array expected";
            for (var i = 0; i < message.addresses.length; ++i) {
                var error = $root.UserAddress.verify(message.addresses[i]);
                if (error)
                    return "addresses." + error;
            }
        }
        return null;
    };

    /**
     * Creates a UserAddressResponse message from a plain object. Also converts values to their respective internal types.
     * @function fromObject
     * @memberof UserAddressResponse
     * @static
     * @param {Object.<string,*>} object Plain object
     * @returns {UserAddressResponse} UserAddressResponse
     */
    UserAddressResponse.fromObject = function fromObject(object) {
        if (object instanceof $root.UserAddressResponse)
            return object;
        var message = new $root.UserAddressResponse();
        if (object.addresses) {
            if (!Array.isArray(object.addresses))
                throw TypeError(".UserAddressResponse.addresses: array expected");
            message.addresses = [];
            for (var i = 0; i < object.addresses.length; ++i) {
                if (typeof object.addresses[i] !== "object")
                    throw TypeError(".UserAddressResponse.addresses: object expected");
                message.addresses[i] = $root.UserAddress.fromObject(object.addresses[i]);
            }
        }
        return message;
    };

    /**
     * Creates a plain object from a UserAddressResponse message. Also converts values to other types if specified.
     * @function toObject
     * @memberof UserAddressResponse
     * @static
     * @param {UserAddressResponse} message UserAddressResponse
     * @param {$protobuf.IConversionOptions} [options] Conversion options
     * @returns {Object.<string,*>} Plain object
     */
    UserAddressResponse.toObject = function toObject(message, options) {
        if (!options)
            options = {};
        var object = {};
        if (options.arrays || options.defaults)
            object.addresses = [];
        if (message.addresses && message.addresses.length) {
            object.addresses = [];
            for (var j = 0; j < message.addresses.length; ++j)
                object.addresses[j] = $root.UserAddress.toObject(message.addresses[j], options);
        }
        return object;
    };

    /**
     * Converts this UserAddressResponse to JSON.
     * @function toJSON
     * @memberof UserAddressResponse
     * @instance
     * @returns {Object.<string,*>} JSON object
     */
    UserAddressResponse.prototype.toJSON = function toJSON() {
        return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
    };

    /**
     * Gets the default type url for UserAddressResponse
     * @function getTypeUrl
     * @memberof UserAddressResponse
     * @static
     * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
     * @returns {string} The default type url
     */
    UserAddressResponse.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
        if (typeUrlPrefix === undefined) {
            typeUrlPrefix = "type.googleapis.com";
        }
        return typeUrlPrefix + "/UserAddressResponse";
    };

    return UserAddressResponse;
})();

$root.UserRecord = (function() {

    /**
     * Properties of a UserRecord.
     * @exports IUserRecord
     * @interface IUserRecord
     * @property {string|null} [userID] UserRecord userID
     * @property {string|null} [nickname] UserRecord nickname
     * @property {string|null} [detail] UserRecord detail
     */

    /**
     * Constructs a new UserRecord.
     * @exports UserRecord
     * @classdesc Represents a UserRecord.
     * @implements IUserRecord
     * @constructor
     * @param {IUserRecord=} [properties] Properties to set
     */
    function UserRecord(properties) {
        if (properties)
            for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                if (properties[keys[i]] != null)
                    this[keys[i]] = properties[keys[i]];
    }

    /**
     * UserRecord userID.
     * @member {string} userID
     * @memberof UserRecord
     * @instance
     */
    UserRecord.prototype.userID = "";

    /**
     * UserRecord nickname.
     * @member {string} nickname
     * @memberof UserRecord
     * @instance
     */
    UserRecord.prototype.nickname = "";

    /**
     * UserRecord detail.
     * @member {string} detail
     * @memberof UserRecord
     * @instance
     */
    UserRecord.prototype.detail = "";

    /**
     * Creates a new UserRecord instance using the specified properties.
     * @function create
     * @memberof UserRecord
     * @static
     * @param {IUserRecord=} [properties] Properties to set
     * @returns {UserRecord} UserRecord instance
     */
    UserRecord.create = function create(properties) {
        return new UserRecord(properties);
    };

    /**
     * Encodes the specified UserRecord message. Does not implicitly {@link UserRecord.verify|verify} messages.
     * @function encode
     * @memberof UserRecord
     * @static
     * @param {IUserRecord} message UserRecord message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    UserRecord.encode = function encode(message, writer) {
        if (!writer)
            writer = $Writer.create();
        if (message.userID != null && Object.hasOwnProperty.call(message, "userID"))
            writer.uint32(/* id 1, wireType 2 =*/10).string(message.userID);
        if (message.nickname != null && Object.hasOwnProperty.call(message, "nickname"))
            writer.uint32(/* id 2, wireType 2 =*/18).string(message.nickname);
        if (message.detail != null && Object.hasOwnProperty.call(message, "detail"))
            writer.uint32(/* id 3, wireType 2 =*/26).string(message.detail);
        return writer;
    };

    /**
     * Encodes the specified UserRecord message, length delimited. Does not implicitly {@link UserRecord.verify|verify} messages.
     * @function encodeDelimited
     * @memberof UserRecord
     * @static
     * @param {IUserRecord} message UserRecord message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    UserRecord.encodeDelimited = function encodeDelimited(message, writer) {
        return this.encode(message, writer).ldelim();
    };

    /**
     * Decodes a UserRecord message from the specified reader or buffer.
     * @function decode
     * @memberof UserRecord
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @param {number} [length] Message length if known beforehand
     * @returns {UserRecord} UserRecord
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    UserRecord.decode = function decode(reader, length, error) {
        if (!(reader instanceof $Reader))
            reader = $Reader.create(reader);
        var end = length === undefined ? reader.len : reader.pos + length, message = new $root.UserRecord();
        while (reader.pos < end) {
            var tag = reader.uint32();
            if (tag === error)
                break;
            switch (tag >>> 3) {
            case 1: {
                    message.userID = reader.string();
                    break;
                }
            case 2: {
                    message.nickname = reader.string();
                    break;
                }
            case 3: {
                    message.detail = reader.string();
                    break;
                }
            default:
                reader.skipType(tag & 7);
                break;
            }
        }
        return message;
    };

    /**
     * Decodes a UserRecord message from the specified reader or buffer, length delimited.
     * @function decodeDelimited
     * @memberof UserRecord
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @returns {UserRecord} UserRecord
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    UserRecord.decodeDelimited = function decodeDelimited(reader) {
        if (!(reader instanceof $Reader))
            reader = new $Reader(reader);
        return this.decode(reader, reader.uint32());
    };

    /**
     * Verifies a UserRecord message.
     * @function verify
     * @memberof UserRecord
     * @static
     * @param {Object.<string,*>} message Plain object to verify
     * @returns {string|null} `null` if valid, otherwise the reason why it is not
     */
    UserRecord.verify = function verify(message) {
        if (typeof message !== "object" || message === null)
            return "object expected";
        if (message.userID != null && message.hasOwnProperty("userID"))
            if (!$util.isString(message.userID))
                return "userID: string expected";
        if (message.nickname != null && message.hasOwnProperty("nickname"))
            if (!$util.isString(message.nickname))
                return "nickname: string expected";
        if (message.detail != null && message.hasOwnProperty("detail"))
            if (!$util.isString(message.detail))
                return "detail: string expected";
        return null;
    };

    /**
     * Creates a UserRecord message from a plain object. Also converts values to their respective internal types.
     * @function fromObject
     * @memberof UserRecord
     * @static
     * @param {Object.<string,*>} object Plain object
     * @returns {UserRecord} UserRecord
     */
    UserRecord.fromObject = function fromObject(object) {
        if (object instanceof $root.UserRecord)
            return object;
        var message = new $root.UserRecord();
        if (object.userID != null)
            message.userID = String(object.userID);
        if (object.nickname != null)
            message.nickname = String(object.nickname);
        if (object.detail != null)
            message.detail = String(object.detail);
        return message;
    };

    /**
     * Creates a plain object from a UserRecord message. Also converts values to other types if specified.
     * @function toObject
     * @memberof UserRecord
     * @static
     * @param {UserRecord} message UserRecord
     * @param {$protobuf.IConversionOptions} [options] Conversion options
     * @returns {Object.<string,*>} Plain object
     */
    UserRecord.toObject = function toObject(message, options) {
        if (!options)
            options = {};
        var object = {};
        if (options.defaults) {
            object.userID = "";
            object.nickname = "";
            object.detail = "";
        }
        if (message.userID != null && message.hasOwnProperty("userID"))
            object.userID = message.userID;
        if (message.nickname != null && message.hasOwnProperty("nickname"))
            object.nickname = message.nickname;
        if (message.detail != null && message.hasOwnProperty("detail"))
            object.detail = message.detail;
        return object;
    };

    /**
     * Converts this UserRecord to JSON.
     * @function toJSON
     * @memberof UserRecord
     * @instance
     * @returns {Object.<string,*>} JSON object
     */
    UserRecord.prototype.toJSON = function toJSON() {
        return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
    };

    /**
     * Gets the default type url for UserRecord
     * @function getTypeUrl
     * @memberof UserRecord
     * @static
     * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
     * @returns {string} The default type url
     */
    UserRecord.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
        if (typeUrlPrefix === undefined) {
            typeUrlPrefix = "type.googleapis.com";
        }
        return typeUrlPrefix + "/UserRecord";
    };

    return UserRecord;
})();

$root.UserRecordResponse = (function() {

    /**
     * Properties of a UserRecordResponse.
     * @exports IUserRecordResponse
     * @interface IUserRecordResponse
     * @property {boolean|null} [more] UserRecordResponse more
     * @property {Array.<IUserRecord>|null} [records] UserRecordResponse records
     */

    /**
     * Constructs a new UserRecordResponse.
     * @exports UserRecordResponse
     * @classdesc Represents a UserRecordResponse.
     * @implements IUserRecordResponse
     * @constructor
     * @param {IUserRecordResponse=} [properties] Properties to set
     */
    function UserRecordResponse(properties) {
        this.records = [];
        if (properties)
            for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                if (properties[keys[i]] != null)
                    this[keys[i]] = properties[keys[i]];
    }

    /**
     * UserRecordResponse more.
     * @member {boolean} more
     * @memberof UserRecordResponse
     * @instance
     */
    UserRecordResponse.prototype.more = false;

    /**
     * UserRecordResponse records.
     * @member {Array.<IUserRecord>} records
     * @memberof UserRecordResponse
     * @instance
     */
    UserRecordResponse.prototype.records = $util.emptyArray;

    /**
     * Creates a new UserRecordResponse instance using the specified properties.
     * @function create
     * @memberof UserRecordResponse
     * @static
     * @param {IUserRecordResponse=} [properties] Properties to set
     * @returns {UserRecordResponse} UserRecordResponse instance
     */
    UserRecordResponse.create = function create(properties) {
        return new UserRecordResponse(properties);
    };

    /**
     * Encodes the specified UserRecordResponse message. Does not implicitly {@link UserRecordResponse.verify|verify} messages.
     * @function encode
     * @memberof UserRecordResponse
     * @static
     * @param {IUserRecordResponse} message UserRecordResponse message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    UserRecordResponse.encode = function encode(message, writer) {
        if (!writer)
            writer = $Writer.create();
        if (message.more != null && Object.hasOwnProperty.call(message, "more"))
            writer.uint32(/* id 1, wireType 0 =*/8).bool(message.more);
        if (message.records != null && message.records.length)
            for (var i = 0; i < message.records.length; ++i)
                $root.UserRecord.encode(message.records[i], writer.uint32(/* id 2, wireType 2 =*/18).fork()).ldelim();
        return writer;
    };

    /**
     * Encodes the specified UserRecordResponse message, length delimited. Does not implicitly {@link UserRecordResponse.verify|verify} messages.
     * @function encodeDelimited
     * @memberof UserRecordResponse
     * @static
     * @param {IUserRecordResponse} message UserRecordResponse message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    UserRecordResponse.encodeDelimited = function encodeDelimited(message, writer) {
        return this.encode(message, writer).ldelim();
    };

    /**
     * Decodes a UserRecordResponse message from the specified reader or buffer.
     * @function decode
     * @memberof UserRecordResponse
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @param {number} [length] Message length if known beforehand
     * @returns {UserRecordResponse} UserRecordResponse
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    UserRecordResponse.decode = function decode(reader, length, error) {
        if (!(reader instanceof $Reader))
            reader = $Reader.create(reader);
        var end = length === undefined ? reader.len : reader.pos + length, message = new $root.UserRecordResponse();
        while (reader.pos < end) {
            var tag = reader.uint32();
            if (tag === error)
                break;
            switch (tag >>> 3) {
            case 1: {
                    message.more = reader.bool();
                    break;
                }
            case 2: {
                    if (!(message.records && message.records.length))
                        message.records = [];
                    message.records.push($root.UserRecord.decode(reader, reader.uint32()));
                    break;
                }
            default:
                reader.skipType(tag & 7);
                break;
            }
        }
        return message;
    };

    /**
     * Decodes a UserRecordResponse message from the specified reader or buffer, length delimited.
     * @function decodeDelimited
     * @memberof UserRecordResponse
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @returns {UserRecordResponse} UserRecordResponse
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    UserRecordResponse.decodeDelimited = function decodeDelimited(reader) {
        if (!(reader instanceof $Reader))
            reader = new $Reader(reader);
        return this.decode(reader, reader.uint32());
    };

    /**
     * Verifies a UserRecordResponse message.
     * @function verify
     * @memberof UserRecordResponse
     * @static
     * @param {Object.<string,*>} message Plain object to verify
     * @returns {string|null} `null` if valid, otherwise the reason why it is not
     */
    UserRecordResponse.verify = function verify(message) {
        if (typeof message !== "object" || message === null)
            return "object expected";
        if (message.more != null && message.hasOwnProperty("more"))
            if (typeof message.more !== "boolean")
                return "more: boolean expected";
        if (message.records != null && message.hasOwnProperty("records")) {
            if (!Array.isArray(message.records))
                return "records: array expected";
            for (var i = 0; i < message.records.length; ++i) {
                var error = $root.UserRecord.verify(message.records[i]);
                if (error)
                    return "records." + error;
            }
        }
        return null;
    };

    /**
     * Creates a UserRecordResponse message from a plain object. Also converts values to their respective internal types.
     * @function fromObject
     * @memberof UserRecordResponse
     * @static
     * @param {Object.<string,*>} object Plain object
     * @returns {UserRecordResponse} UserRecordResponse
     */
    UserRecordResponse.fromObject = function fromObject(object) {
        if (object instanceof $root.UserRecordResponse)
            return object;
        var message = new $root.UserRecordResponse();
        if (object.more != null)
            message.more = Boolean(object.more);
        if (object.records) {
            if (!Array.isArray(object.records))
                throw TypeError(".UserRecordResponse.records: array expected");
            message.records = [];
            for (var i = 0; i < object.records.length; ++i) {
                if (typeof object.records[i] !== "object")
                    throw TypeError(".UserRecordResponse.records: object expected");
                message.records[i] = $root.UserRecord.fromObject(object.records[i]);
            }
        }
        return message;
    };

    /**
     * Creates a plain object from a UserRecordResponse message. Also converts values to other types if specified.
     * @function toObject
     * @memberof UserRecordResponse
     * @static
     * @param {UserRecordResponse} message UserRecordResponse
     * @param {$protobuf.IConversionOptions} [options] Conversion options
     * @returns {Object.<string,*>} Plain object
     */
    UserRecordResponse.toObject = function toObject(message, options) {
        if (!options)
            options = {};
        var object = {};
        if (options.arrays || options.defaults)
            object.records = [];
        if (options.defaults)
            object.more = false;
        if (message.more != null && message.hasOwnProperty("more"))
            object.more = message.more;
        if (message.records && message.records.length) {
            object.records = [];
            for (var j = 0; j < message.records.length; ++j)
                object.records[j] = $root.UserRecord.toObject(message.records[j], options);
        }
        return object;
    };

    /**
     * Converts this UserRecordResponse to JSON.
     * @function toJSON
     * @memberof UserRecordResponse
     * @instance
     * @returns {Object.<string,*>} JSON object
     */
    UserRecordResponse.prototype.toJSON = function toJSON() {
        return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
    };

    /**
     * Gets the default type url for UserRecordResponse
     * @function getTypeUrl
     * @memberof UserRecordResponse
     * @static
     * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
     * @returns {string} The default type url
     */
    UserRecordResponse.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
        if (typeUrlPrefix === undefined) {
            typeUrlPrefix = "type.googleapis.com";
        }
        return typeUrlPrefix + "/UserRecordResponse";
    };

    return UserRecordResponse;
})();

$root.UserCreateRequest = (function() {

    /**
     * Properties of a UserCreateRequest.
     * @exports IUserCreateRequest
     * @interface IUserCreateRequest
     * @property {string|null} [detail] UserCreateRequest detail
     */

    /**
     * Constructs a new UserCreateRequest.
     * @exports UserCreateRequest
     * @classdesc Represents a UserCreateRequest.
     * @implements IUserCreateRequest
     * @constructor
     * @param {IUserCreateRequest=} [properties] Properties to set
     */
    function UserCreateRequest(properties) {
        if (properties)
            for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                if (properties[keys[i]] != null)
                    this[keys[i]] = properties[keys[i]];
    }

    /**
     * UserCreateRequest detail.
     * @member {string} detail
     * @memberof UserCreateRequest
     * @instance
     */
    UserCreateRequest.prototype.detail = "";

    /**
     * Creates a new UserCreateRequest instance using the specified properties.
     * @function create
     * @memberof UserCreateRequest
     * @static
     * @param {IUserCreateRequest=} [properties] Properties to set
     * @returns {UserCreateRequest} UserCreateRequest instance
     */
    UserCreateRequest.create = function create(properties) {
        return new UserCreateRequest(properties);
    };

    /**
     * Encodes the specified UserCreateRequest message. Does not implicitly {@link UserCreateRequest.verify|verify} messages.
     * @function encode
     * @memberof UserCreateRequest
     * @static
     * @param {IUserCreateRequest} message UserCreateRequest message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    UserCreateRequest.encode = function encode(message, writer) {
        if (!writer)
            writer = $Writer.create();
        if (message.detail != null && Object.hasOwnProperty.call(message, "detail"))
            writer.uint32(/* id 1, wireType 2 =*/10).string(message.detail);
        return writer;
    };

    /**
     * Encodes the specified UserCreateRequest message, length delimited. Does not implicitly {@link UserCreateRequest.verify|verify} messages.
     * @function encodeDelimited
     * @memberof UserCreateRequest
     * @static
     * @param {IUserCreateRequest} message UserCreateRequest message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    UserCreateRequest.encodeDelimited = function encodeDelimited(message, writer) {
        return this.encode(message, writer).ldelim();
    };

    /**
     * Decodes a UserCreateRequest message from the specified reader or buffer.
     * @function decode
     * @memberof UserCreateRequest
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @param {number} [length] Message length if known beforehand
     * @returns {UserCreateRequest} UserCreateRequest
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    UserCreateRequest.decode = function decode(reader, length, error) {
        if (!(reader instanceof $Reader))
            reader = $Reader.create(reader);
        var end = length === undefined ? reader.len : reader.pos + length, message = new $root.UserCreateRequest();
        while (reader.pos < end) {
            var tag = reader.uint32();
            if (tag === error)
                break;
            switch (tag >>> 3) {
            case 1: {
                    message.detail = reader.string();
                    break;
                }
            default:
                reader.skipType(tag & 7);
                break;
            }
        }
        return message;
    };

    /**
     * Decodes a UserCreateRequest message from the specified reader or buffer, length delimited.
     * @function decodeDelimited
     * @memberof UserCreateRequest
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @returns {UserCreateRequest} UserCreateRequest
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    UserCreateRequest.decodeDelimited = function decodeDelimited(reader) {
        if (!(reader instanceof $Reader))
            reader = new $Reader(reader);
        return this.decode(reader, reader.uint32());
    };

    /**
     * Verifies a UserCreateRequest message.
     * @function verify
     * @memberof UserCreateRequest
     * @static
     * @param {Object.<string,*>} message Plain object to verify
     * @returns {string|null} `null` if valid, otherwise the reason why it is not
     */
    UserCreateRequest.verify = function verify(message) {
        if (typeof message !== "object" || message === null)
            return "object expected";
        if (message.detail != null && message.hasOwnProperty("detail"))
            if (!$util.isString(message.detail))
                return "detail: string expected";
        return null;
    };

    /**
     * Creates a UserCreateRequest message from a plain object. Also converts values to their respective internal types.
     * @function fromObject
     * @memberof UserCreateRequest
     * @static
     * @param {Object.<string,*>} object Plain object
     * @returns {UserCreateRequest} UserCreateRequest
     */
    UserCreateRequest.fromObject = function fromObject(object) {
        if (object instanceof $root.UserCreateRequest)
            return object;
        var message = new $root.UserCreateRequest();
        if (object.detail != null)
            message.detail = String(object.detail);
        return message;
    };

    /**
     * Creates a plain object from a UserCreateRequest message. Also converts values to other types if specified.
     * @function toObject
     * @memberof UserCreateRequest
     * @static
     * @param {UserCreateRequest} message UserCreateRequest
     * @param {$protobuf.IConversionOptions} [options] Conversion options
     * @returns {Object.<string,*>} Plain object
     */
    UserCreateRequest.toObject = function toObject(message, options) {
        if (!options)
            options = {};
        var object = {};
        if (options.defaults)
            object.detail = "";
        if (message.detail != null && message.hasOwnProperty("detail"))
            object.detail = message.detail;
        return object;
    };

    /**
     * Converts this UserCreateRequest to JSON.
     * @function toJSON
     * @memberof UserCreateRequest
     * @instance
     * @returns {Object.<string,*>} JSON object
     */
    UserCreateRequest.prototype.toJSON = function toJSON() {
        return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
    };

    /**
     * Gets the default type url for UserCreateRequest
     * @function getTypeUrl
     * @memberof UserCreateRequest
     * @static
     * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
     * @returns {string} The default type url
     */
    UserCreateRequest.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
        if (typeUrlPrefix === undefined) {
            typeUrlPrefix = "type.googleapis.com";
        }
        return typeUrlPrefix + "/UserCreateRequest";
    };

    return UserCreateRequest;
})();

$root.UserCreateResponse = (function() {

    /**
     * Properties of a UserCreateResponse.
     * @exports IUserCreateResponse
     * @interface IUserCreateResponse
     * @property {string|null} [userID] UserCreateResponse userID
     */

    /**
     * Constructs a new UserCreateResponse.
     * @exports UserCreateResponse
     * @classdesc Represents a UserCreateResponse.
     * @implements IUserCreateResponse
     * @constructor
     * @param {IUserCreateResponse=} [properties] Properties to set
     */
    function UserCreateResponse(properties) {
        if (properties)
            for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                if (properties[keys[i]] != null)
                    this[keys[i]] = properties[keys[i]];
    }

    /**
     * UserCreateResponse userID.
     * @member {string} userID
     * @memberof UserCreateResponse
     * @instance
     */
    UserCreateResponse.prototype.userID = "";

    /**
     * Creates a new UserCreateResponse instance using the specified properties.
     * @function create
     * @memberof UserCreateResponse
     * @static
     * @param {IUserCreateResponse=} [properties] Properties to set
     * @returns {UserCreateResponse} UserCreateResponse instance
     */
    UserCreateResponse.create = function create(properties) {
        return new UserCreateResponse(properties);
    };

    /**
     * Encodes the specified UserCreateResponse message. Does not implicitly {@link UserCreateResponse.verify|verify} messages.
     * @function encode
     * @memberof UserCreateResponse
     * @static
     * @param {IUserCreateResponse} message UserCreateResponse message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    UserCreateResponse.encode = function encode(message, writer) {
        if (!writer)
            writer = $Writer.create();
        if (message.userID != null && Object.hasOwnProperty.call(message, "userID"))
            writer.uint32(/* id 1, wireType 2 =*/10).string(message.userID);
        return writer;
    };

    /**
     * Encodes the specified UserCreateResponse message, length delimited. Does not implicitly {@link UserCreateResponse.verify|verify} messages.
     * @function encodeDelimited
     * @memberof UserCreateResponse
     * @static
     * @param {IUserCreateResponse} message UserCreateResponse message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    UserCreateResponse.encodeDelimited = function encodeDelimited(message, writer) {
        return this.encode(message, writer).ldelim();
    };

    /**
     * Decodes a UserCreateResponse message from the specified reader or buffer.
     * @function decode
     * @memberof UserCreateResponse
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @param {number} [length] Message length if known beforehand
     * @returns {UserCreateResponse} UserCreateResponse
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    UserCreateResponse.decode = function decode(reader, length, error) {
        if (!(reader instanceof $Reader))
            reader = $Reader.create(reader);
        var end = length === undefined ? reader.len : reader.pos + length, message = new $root.UserCreateResponse();
        while (reader.pos < end) {
            var tag = reader.uint32();
            if (tag === error)
                break;
            switch (tag >>> 3) {
            case 1: {
                    message.userID = reader.string();
                    break;
                }
            default:
                reader.skipType(tag & 7);
                break;
            }
        }
        return message;
    };

    /**
     * Decodes a UserCreateResponse message from the specified reader or buffer, length delimited.
     * @function decodeDelimited
     * @memberof UserCreateResponse
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @returns {UserCreateResponse} UserCreateResponse
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    UserCreateResponse.decodeDelimited = function decodeDelimited(reader) {
        if (!(reader instanceof $Reader))
            reader = new $Reader(reader);
        return this.decode(reader, reader.uint32());
    };

    /**
     * Verifies a UserCreateResponse message.
     * @function verify
     * @memberof UserCreateResponse
     * @static
     * @param {Object.<string,*>} message Plain object to verify
     * @returns {string|null} `null` if valid, otherwise the reason why it is not
     */
    UserCreateResponse.verify = function verify(message) {
        if (typeof message !== "object" || message === null)
            return "object expected";
        if (message.userID != null && message.hasOwnProperty("userID"))
            if (!$util.isString(message.userID))
                return "userID: string expected";
        return null;
    };

    /**
     * Creates a UserCreateResponse message from a plain object. Also converts values to their respective internal types.
     * @function fromObject
     * @memberof UserCreateResponse
     * @static
     * @param {Object.<string,*>} object Plain object
     * @returns {UserCreateResponse} UserCreateResponse
     */
    UserCreateResponse.fromObject = function fromObject(object) {
        if (object instanceof $root.UserCreateResponse)
            return object;
        var message = new $root.UserCreateResponse();
        if (object.userID != null)
            message.userID = String(object.userID);
        return message;
    };

    /**
     * Creates a plain object from a UserCreateResponse message. Also converts values to other types if specified.
     * @function toObject
     * @memberof UserCreateResponse
     * @static
     * @param {UserCreateResponse} message UserCreateResponse
     * @param {$protobuf.IConversionOptions} [options] Conversion options
     * @returns {Object.<string,*>} Plain object
     */
    UserCreateResponse.toObject = function toObject(message, options) {
        if (!options)
            options = {};
        var object = {};
        if (options.defaults)
            object.userID = "";
        if (message.userID != null && message.hasOwnProperty("userID"))
            object.userID = message.userID;
        return object;
    };

    /**
     * Converts this UserCreateResponse to JSON.
     * @function toJSON
     * @memberof UserCreateResponse
     * @instance
     * @returns {Object.<string,*>} JSON object
     */
    UserCreateResponse.prototype.toJSON = function toJSON() {
        return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
    };

    /**
     * Gets the default type url for UserCreateResponse
     * @function getTypeUrl
     * @memberof UserCreateResponse
     * @static
     * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
     * @returns {string} The default type url
     */
    UserCreateResponse.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
        if (typeUrlPrefix === undefined) {
            typeUrlPrefix = "type.googleapis.com";
        }
        return typeUrlPrefix + "/UserCreateResponse";
    };

    return UserCreateResponse;
})();

$root.UserNicknameResponse = (function() {

    /**
     * Properties of a UserNicknameResponse.
     * @exports IUserNicknameResponse
     * @interface IUserNicknameResponse
     * @property {string|null} [nickname] UserNicknameResponse nickname
     */

    /**
     * Constructs a new UserNicknameResponse.
     * @exports UserNicknameResponse
     * @classdesc Represents a UserNicknameResponse.
     * @implements IUserNicknameResponse
     * @constructor
     * @param {IUserNicknameResponse=} [properties] Properties to set
     */
    function UserNicknameResponse(properties) {
        if (properties)
            for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                if (properties[keys[i]] != null)
                    this[keys[i]] = properties[keys[i]];
    }

    /**
     * UserNicknameResponse nickname.
     * @member {string} nickname
     * @memberof UserNicknameResponse
     * @instance
     */
    UserNicknameResponse.prototype.nickname = "";

    /**
     * Creates a new UserNicknameResponse instance using the specified properties.
     * @function create
     * @memberof UserNicknameResponse
     * @static
     * @param {IUserNicknameResponse=} [properties] Properties to set
     * @returns {UserNicknameResponse} UserNicknameResponse instance
     */
    UserNicknameResponse.create = function create(properties) {
        return new UserNicknameResponse(properties);
    };

    /**
     * Encodes the specified UserNicknameResponse message. Does not implicitly {@link UserNicknameResponse.verify|verify} messages.
     * @function encode
     * @memberof UserNicknameResponse
     * @static
     * @param {IUserNicknameResponse} message UserNicknameResponse message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    UserNicknameResponse.encode = function encode(message, writer) {
        if (!writer)
            writer = $Writer.create();
        if (message.nickname != null && Object.hasOwnProperty.call(message, "nickname"))
            writer.uint32(/* id 1, wireType 2 =*/10).string(message.nickname);
        return writer;
    };

    /**
     * Encodes the specified UserNicknameResponse message, length delimited. Does not implicitly {@link UserNicknameResponse.verify|verify} messages.
     * @function encodeDelimited
     * @memberof UserNicknameResponse
     * @static
     * @param {IUserNicknameResponse} message UserNicknameResponse message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    UserNicknameResponse.encodeDelimited = function encodeDelimited(message, writer) {
        return this.encode(message, writer).ldelim();
    };

    /**
     * Decodes a UserNicknameResponse message from the specified reader or buffer.
     * @function decode
     * @memberof UserNicknameResponse
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @param {number} [length] Message length if known beforehand
     * @returns {UserNicknameResponse} UserNicknameResponse
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    UserNicknameResponse.decode = function decode(reader, length, error) {
        if (!(reader instanceof $Reader))
            reader = $Reader.create(reader);
        var end = length === undefined ? reader.len : reader.pos + length, message = new $root.UserNicknameResponse();
        while (reader.pos < end) {
            var tag = reader.uint32();
            if (tag === error)
                break;
            switch (tag >>> 3) {
            case 1: {
                    message.nickname = reader.string();
                    break;
                }
            default:
                reader.skipType(tag & 7);
                break;
            }
        }
        return message;
    };

    /**
     * Decodes a UserNicknameResponse message from the specified reader or buffer, length delimited.
     * @function decodeDelimited
     * @memberof UserNicknameResponse
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @returns {UserNicknameResponse} UserNicknameResponse
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    UserNicknameResponse.decodeDelimited = function decodeDelimited(reader) {
        if (!(reader instanceof $Reader))
            reader = new $Reader(reader);
        return this.decode(reader, reader.uint32());
    };

    /**
     * Verifies a UserNicknameResponse message.
     * @function verify
     * @memberof UserNicknameResponse
     * @static
     * @param {Object.<string,*>} message Plain object to verify
     * @returns {string|null} `null` if valid, otherwise the reason why it is not
     */
    UserNicknameResponse.verify = function verify(message) {
        if (typeof message !== "object" || message === null)
            return "object expected";
        if (message.nickname != null && message.hasOwnProperty("nickname"))
            if (!$util.isString(message.nickname))
                return "nickname: string expected";
        return null;
    };

    /**
     * Creates a UserNicknameResponse message from a plain object. Also converts values to their respective internal types.
     * @function fromObject
     * @memberof UserNicknameResponse
     * @static
     * @param {Object.<string,*>} object Plain object
     * @returns {UserNicknameResponse} UserNicknameResponse
     */
    UserNicknameResponse.fromObject = function fromObject(object) {
        if (object instanceof $root.UserNicknameResponse)
            return object;
        var message = new $root.UserNicknameResponse();
        if (object.nickname != null)
            message.nickname = String(object.nickname);
        return message;
    };

    /**
     * Creates a plain object from a UserNicknameResponse message. Also converts values to other types if specified.
     * @function toObject
     * @memberof UserNicknameResponse
     * @static
     * @param {UserNicknameResponse} message UserNicknameResponse
     * @param {$protobuf.IConversionOptions} [options] Conversion options
     * @returns {Object.<string,*>} Plain object
     */
    UserNicknameResponse.toObject = function toObject(message, options) {
        if (!options)
            options = {};
        var object = {};
        if (options.defaults)
            object.nickname = "";
        if (message.nickname != null && message.hasOwnProperty("nickname"))
            object.nickname = message.nickname;
        return object;
    };

    /**
     * Converts this UserNicknameResponse to JSON.
     * @function toJSON
     * @memberof UserNicknameResponse
     * @instance
     * @returns {Object.<string,*>} JSON object
     */
    UserNicknameResponse.prototype.toJSON = function toJSON() {
        return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
    };

    /**
     * Gets the default type url for UserNicknameResponse
     * @function getTypeUrl
     * @memberof UserNicknameResponse
     * @static
     * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
     * @returns {string} The default type url
     */
    UserNicknameResponse.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
        if (typeUrlPrefix === undefined) {
            typeUrlPrefix = "type.googleapis.com";
        }
        return typeUrlPrefix + "/UserNicknameResponse";
    };

    return UserNicknameResponse;
})();

$root.AdminCredential = (function() {

    /**
     * Properties of an AdminCredential.
     * @exports IAdminCredential
     * @interface IAdminCredential
     * @property {string|null} [account] AdminCredential account
     * @property {number|null} [privilege] AdminCredential privilege
     */

    /**
     * Constructs a new AdminCredential.
     * @exports AdminCredential
     * @classdesc Represents an AdminCredential.
     * @implements IAdminCredential
     * @constructor
     * @param {IAdminCredential=} [properties] Properties to set
     */
    function AdminCredential(properties) {
        if (properties)
            for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                if (properties[keys[i]] != null)
                    this[keys[i]] = properties[keys[i]];
    }

    /**
     * AdminCredential account.
     * @member {string} account
     * @memberof AdminCredential
     * @instance
     */
    AdminCredential.prototype.account = "";

    /**
     * AdminCredential privilege.
     * @member {number} privilege
     * @memberof AdminCredential
     * @instance
     */
    AdminCredential.prototype.privilege = 0;

    /**
     * Creates a new AdminCredential instance using the specified properties.
     * @function create
     * @memberof AdminCredential
     * @static
     * @param {IAdminCredential=} [properties] Properties to set
     * @returns {AdminCredential} AdminCredential instance
     */
    AdminCredential.create = function create(properties) {
        return new AdminCredential(properties);
    };

    /**
     * Encodes the specified AdminCredential message. Does not implicitly {@link AdminCredential.verify|verify} messages.
     * @function encode
     * @memberof AdminCredential
     * @static
     * @param {IAdminCredential} message AdminCredential message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    AdminCredential.encode = function encode(message, writer) {
        if (!writer)
            writer = $Writer.create();
        if (message.account != null && Object.hasOwnProperty.call(message, "account"))
            writer.uint32(/* id 1, wireType 2 =*/10).string(message.account);
        if (message.privilege != null && Object.hasOwnProperty.call(message, "privilege"))
            writer.uint32(/* id 2, wireType 0 =*/16).uint32(message.privilege);
        return writer;
    };

    /**
     * Encodes the specified AdminCredential message, length delimited. Does not implicitly {@link AdminCredential.verify|verify} messages.
     * @function encodeDelimited
     * @memberof AdminCredential
     * @static
     * @param {IAdminCredential} message AdminCredential message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    AdminCredential.encodeDelimited = function encodeDelimited(message, writer) {
        return this.encode(message, writer).ldelim();
    };

    /**
     * Decodes an AdminCredential message from the specified reader or buffer.
     * @function decode
     * @memberof AdminCredential
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @param {number} [length] Message length if known beforehand
     * @returns {AdminCredential} AdminCredential
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    AdminCredential.decode = function decode(reader, length, error) {
        if (!(reader instanceof $Reader))
            reader = $Reader.create(reader);
        var end = length === undefined ? reader.len : reader.pos + length, message = new $root.AdminCredential();
        while (reader.pos < end) {
            var tag = reader.uint32();
            if (tag === error)
                break;
            switch (tag >>> 3) {
            case 1: {
                    message.account = reader.string();
                    break;
                }
            case 2: {
                    message.privilege = reader.uint32();
                    break;
                }
            default:
                reader.skipType(tag & 7);
                break;
            }
        }
        return message;
    };

    /**
     * Decodes an AdminCredential message from the specified reader or buffer, length delimited.
     * @function decodeDelimited
     * @memberof AdminCredential
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @returns {AdminCredential} AdminCredential
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    AdminCredential.decodeDelimited = function decodeDelimited(reader) {
        if (!(reader instanceof $Reader))
            reader = new $Reader(reader);
        return this.decode(reader, reader.uint32());
    };

    /**
     * Verifies an AdminCredential message.
     * @function verify
     * @memberof AdminCredential
     * @static
     * @param {Object.<string,*>} message Plain object to verify
     * @returns {string|null} `null` if valid, otherwise the reason why it is not
     */
    AdminCredential.verify = function verify(message) {
        if (typeof message !== "object" || message === null)
            return "object expected";
        if (message.account != null && message.hasOwnProperty("account"))
            if (!$util.isString(message.account))
                return "account: string expected";
        if (message.privilege != null && message.hasOwnProperty("privilege"))
            if (!$util.isInteger(message.privilege))
                return "privilege: integer expected";
        return null;
    };

    /**
     * Creates an AdminCredential message from a plain object. Also converts values to their respective internal types.
     * @function fromObject
     * @memberof AdminCredential
     * @static
     * @param {Object.<string,*>} object Plain object
     * @returns {AdminCredential} AdminCredential
     */
    AdminCredential.fromObject = function fromObject(object) {
        if (object instanceof $root.AdminCredential)
            return object;
        var message = new $root.AdminCredential();
        if (object.account != null)
            message.account = String(object.account);
        if (object.privilege != null)
            message.privilege = object.privilege >>> 0;
        return message;
    };

    /**
     * Creates a plain object from an AdminCredential message. Also converts values to other types if specified.
     * @function toObject
     * @memberof AdminCredential
     * @static
     * @param {AdminCredential} message AdminCredential
     * @param {$protobuf.IConversionOptions} [options] Conversion options
     * @returns {Object.<string,*>} Plain object
     */
    AdminCredential.toObject = function toObject(message, options) {
        if (!options)
            options = {};
        var object = {};
        if (options.defaults) {
            object.account = "";
            object.privilege = 0;
        }
        if (message.account != null && message.hasOwnProperty("account"))
            object.account = message.account;
        if (message.privilege != null && message.hasOwnProperty("privilege"))
            object.privilege = message.privilege;
        return object;
    };

    /**
     * Converts this AdminCredential to JSON.
     * @function toJSON
     * @memberof AdminCredential
     * @instance
     * @returns {Object.<string,*>} JSON object
     */
    AdminCredential.prototype.toJSON = function toJSON() {
        return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
    };

    /**
     * Gets the default type url for AdminCredential
     * @function getTypeUrl
     * @memberof AdminCredential
     * @static
     * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
     * @returns {string} The default type url
     */
    AdminCredential.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
        if (typeUrlPrefix === undefined) {
            typeUrlPrefix = "type.googleapis.com";
        }
        return typeUrlPrefix + "/AdminCredential";
    };

    return AdminCredential;
})();

$root.AdminLoginRequest = (function() {

    /**
     * Properties of an AdminLoginRequest.
     * @exports IAdminLoginRequest
     * @interface IAdminLoginRequest
     * @property {string|null} [account] AdminLoginRequest account
     * @property {string|null} [password] AdminLoginRequest password
     */

    /**
     * Constructs a new AdminLoginRequest.
     * @exports AdminLoginRequest
     * @classdesc Represents an AdminLoginRequest.
     * @implements IAdminLoginRequest
     * @constructor
     * @param {IAdminLoginRequest=} [properties] Properties to set
     */
    function AdminLoginRequest(properties) {
        if (properties)
            for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                if (properties[keys[i]] != null)
                    this[keys[i]] = properties[keys[i]];
    }

    /**
     * AdminLoginRequest account.
     * @member {string} account
     * @memberof AdminLoginRequest
     * @instance
     */
    AdminLoginRequest.prototype.account = "";

    /**
     * AdminLoginRequest password.
     * @member {string} password
     * @memberof AdminLoginRequest
     * @instance
     */
    AdminLoginRequest.prototype.password = "";

    /**
     * Creates a new AdminLoginRequest instance using the specified properties.
     * @function create
     * @memberof AdminLoginRequest
     * @static
     * @param {IAdminLoginRequest=} [properties] Properties to set
     * @returns {AdminLoginRequest} AdminLoginRequest instance
     */
    AdminLoginRequest.create = function create(properties) {
        return new AdminLoginRequest(properties);
    };

    /**
     * Encodes the specified AdminLoginRequest message. Does not implicitly {@link AdminLoginRequest.verify|verify} messages.
     * @function encode
     * @memberof AdminLoginRequest
     * @static
     * @param {IAdminLoginRequest} message AdminLoginRequest message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    AdminLoginRequest.encode = function encode(message, writer) {
        if (!writer)
            writer = $Writer.create();
        if (message.account != null && Object.hasOwnProperty.call(message, "account"))
            writer.uint32(/* id 1, wireType 2 =*/10).string(message.account);
        if (message.password != null && Object.hasOwnProperty.call(message, "password"))
            writer.uint32(/* id 2, wireType 2 =*/18).string(message.password);
        return writer;
    };

    /**
     * Encodes the specified AdminLoginRequest message, length delimited. Does not implicitly {@link AdminLoginRequest.verify|verify} messages.
     * @function encodeDelimited
     * @memberof AdminLoginRequest
     * @static
     * @param {IAdminLoginRequest} message AdminLoginRequest message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    AdminLoginRequest.encodeDelimited = function encodeDelimited(message, writer) {
        return this.encode(message, writer).ldelim();
    };

    /**
     * Decodes an AdminLoginRequest message from the specified reader or buffer.
     * @function decode
     * @memberof AdminLoginRequest
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @param {number} [length] Message length if known beforehand
     * @returns {AdminLoginRequest} AdminLoginRequest
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    AdminLoginRequest.decode = function decode(reader, length, error) {
        if (!(reader instanceof $Reader))
            reader = $Reader.create(reader);
        var end = length === undefined ? reader.len : reader.pos + length, message = new $root.AdminLoginRequest();
        while (reader.pos < end) {
            var tag = reader.uint32();
            if (tag === error)
                break;
            switch (tag >>> 3) {
            case 1: {
                    message.account = reader.string();
                    break;
                }
            case 2: {
                    message.password = reader.string();
                    break;
                }
            default:
                reader.skipType(tag & 7);
                break;
            }
        }
        return message;
    };

    /**
     * Decodes an AdminLoginRequest message from the specified reader or buffer, length delimited.
     * @function decodeDelimited
     * @memberof AdminLoginRequest
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @returns {AdminLoginRequest} AdminLoginRequest
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    AdminLoginRequest.decodeDelimited = function decodeDelimited(reader) {
        if (!(reader instanceof $Reader))
            reader = new $Reader(reader);
        return this.decode(reader, reader.uint32());
    };

    /**
     * Verifies an AdminLoginRequest message.
     * @function verify
     * @memberof AdminLoginRequest
     * @static
     * @param {Object.<string,*>} message Plain object to verify
     * @returns {string|null} `null` if valid, otherwise the reason why it is not
     */
    AdminLoginRequest.verify = function verify(message) {
        if (typeof message !== "object" || message === null)
            return "object expected";
        if (message.account != null && message.hasOwnProperty("account"))
            if (!$util.isString(message.account))
                return "account: string expected";
        if (message.password != null && message.hasOwnProperty("password"))
            if (!$util.isString(message.password))
                return "password: string expected";
        return null;
    };

    /**
     * Creates an AdminLoginRequest message from a plain object. Also converts values to their respective internal types.
     * @function fromObject
     * @memberof AdminLoginRequest
     * @static
     * @param {Object.<string,*>} object Plain object
     * @returns {AdminLoginRequest} AdminLoginRequest
     */
    AdminLoginRequest.fromObject = function fromObject(object) {
        if (object instanceof $root.AdminLoginRequest)
            return object;
        var message = new $root.AdminLoginRequest();
        if (object.account != null)
            message.account = String(object.account);
        if (object.password != null)
            message.password = String(object.password);
        return message;
    };

    /**
     * Creates a plain object from an AdminLoginRequest message. Also converts values to other types if specified.
     * @function toObject
     * @memberof AdminLoginRequest
     * @static
     * @param {AdminLoginRequest} message AdminLoginRequest
     * @param {$protobuf.IConversionOptions} [options] Conversion options
     * @returns {Object.<string,*>} Plain object
     */
    AdminLoginRequest.toObject = function toObject(message, options) {
        if (!options)
            options = {};
        var object = {};
        if (options.defaults) {
            object.account = "";
            object.password = "";
        }
        if (message.account != null && message.hasOwnProperty("account"))
            object.account = message.account;
        if (message.password != null && message.hasOwnProperty("password"))
            object.password = message.password;
        return object;
    };

    /**
     * Converts this AdminLoginRequest to JSON.
     * @function toJSON
     * @memberof AdminLoginRequest
     * @instance
     * @returns {Object.<string,*>} JSON object
     */
    AdminLoginRequest.prototype.toJSON = function toJSON() {
        return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
    };

    /**
     * Gets the default type url for AdminLoginRequest
     * @function getTypeUrl
     * @memberof AdminLoginRequest
     * @static
     * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
     * @returns {string} The default type url
     */
    AdminLoginRequest.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
        if (typeUrlPrefix === undefined) {
            typeUrlPrefix = "type.googleapis.com";
        }
        return typeUrlPrefix + "/AdminLoginRequest";
    };

    return AdminLoginRequest;
})();

$root.AdminLoginResponse = (function() {

    /**
     * Properties of an AdminLoginResponse.
     * @exports IAdminLoginResponse
     * @interface IAdminLoginResponse
     * @property {LoginState|null} [state] AdminLoginResponse state
     * @property {string|null} [credential] AdminLoginResponse credential
     */

    /**
     * Constructs a new AdminLoginResponse.
     * @exports AdminLoginResponse
     * @classdesc Represents an AdminLoginResponse.
     * @implements IAdminLoginResponse
     * @constructor
     * @param {IAdminLoginResponse=} [properties] Properties to set
     */
    function AdminLoginResponse(properties) {
        if (properties)
            for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                if (properties[keys[i]] != null)
                    this[keys[i]] = properties[keys[i]];
    }

    /**
     * AdminLoginResponse state.
     * @member {LoginState} state
     * @memberof AdminLoginResponse
     * @instance
     */
    AdminLoginResponse.prototype.state = 0;

    /**
     * AdminLoginResponse credential.
     * @member {string} credential
     * @memberof AdminLoginResponse
     * @instance
     */
    AdminLoginResponse.prototype.credential = "";

    /**
     * Creates a new AdminLoginResponse instance using the specified properties.
     * @function create
     * @memberof AdminLoginResponse
     * @static
     * @param {IAdminLoginResponse=} [properties] Properties to set
     * @returns {AdminLoginResponse} AdminLoginResponse instance
     */
    AdminLoginResponse.create = function create(properties) {
        return new AdminLoginResponse(properties);
    };

    /**
     * Encodes the specified AdminLoginResponse message. Does not implicitly {@link AdminLoginResponse.verify|verify} messages.
     * @function encode
     * @memberof AdminLoginResponse
     * @static
     * @param {IAdminLoginResponse} message AdminLoginResponse message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    AdminLoginResponse.encode = function encode(message, writer) {
        if (!writer)
            writer = $Writer.create();
        if (message.state != null && Object.hasOwnProperty.call(message, "state"))
            writer.uint32(/* id 1, wireType 0 =*/8).int32(message.state);
        if (message.credential != null && Object.hasOwnProperty.call(message, "credential"))
            writer.uint32(/* id 2, wireType 2 =*/18).string(message.credential);
        return writer;
    };

    /**
     * Encodes the specified AdminLoginResponse message, length delimited. Does not implicitly {@link AdminLoginResponse.verify|verify} messages.
     * @function encodeDelimited
     * @memberof AdminLoginResponse
     * @static
     * @param {IAdminLoginResponse} message AdminLoginResponse message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    AdminLoginResponse.encodeDelimited = function encodeDelimited(message, writer) {
        return this.encode(message, writer).ldelim();
    };

    /**
     * Decodes an AdminLoginResponse message from the specified reader or buffer.
     * @function decode
     * @memberof AdminLoginResponse
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @param {number} [length] Message length if known beforehand
     * @returns {AdminLoginResponse} AdminLoginResponse
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    AdminLoginResponse.decode = function decode(reader, length, error) {
        if (!(reader instanceof $Reader))
            reader = $Reader.create(reader);
        var end = length === undefined ? reader.len : reader.pos + length, message = new $root.AdminLoginResponse();
        while (reader.pos < end) {
            var tag = reader.uint32();
            if (tag === error)
                break;
            switch (tag >>> 3) {
            case 1: {
                    message.state = reader.int32();
                    break;
                }
            case 2: {
                    message.credential = reader.string();
                    break;
                }
            default:
                reader.skipType(tag & 7);
                break;
            }
        }
        return message;
    };

    /**
     * Decodes an AdminLoginResponse message from the specified reader or buffer, length delimited.
     * @function decodeDelimited
     * @memberof AdminLoginResponse
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @returns {AdminLoginResponse} AdminLoginResponse
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    AdminLoginResponse.decodeDelimited = function decodeDelimited(reader) {
        if (!(reader instanceof $Reader))
            reader = new $Reader(reader);
        return this.decode(reader, reader.uint32());
    };

    /**
     * Verifies an AdminLoginResponse message.
     * @function verify
     * @memberof AdminLoginResponse
     * @static
     * @param {Object.<string,*>} message Plain object to verify
     * @returns {string|null} `null` if valid, otherwise the reason why it is not
     */
    AdminLoginResponse.verify = function verify(message) {
        if (typeof message !== "object" || message === null)
            return "object expected";
        if (message.state != null && message.hasOwnProperty("state"))
            switch (message.state) {
            default:
                return "state: enum value expected";
            case 0:
            case 1:
            case 2:
                break;
            }
        if (message.credential != null && message.hasOwnProperty("credential"))
            if (!$util.isString(message.credential))
                return "credential: string expected";
        return null;
    };

    /**
     * Creates an AdminLoginResponse message from a plain object. Also converts values to their respective internal types.
     * @function fromObject
     * @memberof AdminLoginResponse
     * @static
     * @param {Object.<string,*>} object Plain object
     * @returns {AdminLoginResponse} AdminLoginResponse
     */
    AdminLoginResponse.fromObject = function fromObject(object) {
        if (object instanceof $root.AdminLoginResponse)
            return object;
        var message = new $root.AdminLoginResponse();
        switch (object.state) {
        default:
            if (typeof object.state === "number") {
                message.state = object.state;
                break;
            }
            break;
        case "SUCCEEDED":
        case 0:
            message.state = 0;
            break;
        case "FAILED":
        case 1:
            message.state = 1;
            break;
        case "NOT_ACTIVATED":
        case 2:
            message.state = 2;
            break;
        }
        if (object.credential != null)
            message.credential = String(object.credential);
        return message;
    };

    /**
     * Creates a plain object from an AdminLoginResponse message. Also converts values to other types if specified.
     * @function toObject
     * @memberof AdminLoginResponse
     * @static
     * @param {AdminLoginResponse} message AdminLoginResponse
     * @param {$protobuf.IConversionOptions} [options] Conversion options
     * @returns {Object.<string,*>} Plain object
     */
    AdminLoginResponse.toObject = function toObject(message, options) {
        if (!options)
            options = {};
        var object = {};
        if (options.defaults) {
            object.state = options.enums === String ? "SUCCEEDED" : 0;
            object.credential = "";
        }
        if (message.state != null && message.hasOwnProperty("state"))
            object.state = options.enums === String ? $root.LoginState[message.state] === undefined ? message.state : $root.LoginState[message.state] : message.state;
        if (message.credential != null && message.hasOwnProperty("credential"))
            object.credential = message.credential;
        return object;
    };

    /**
     * Converts this AdminLoginResponse to JSON.
     * @function toJSON
     * @memberof AdminLoginResponse
     * @instance
     * @returns {Object.<string,*>} JSON object
     */
    AdminLoginResponse.prototype.toJSON = function toJSON() {
        return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
    };

    /**
     * Gets the default type url for AdminLoginResponse
     * @function getTypeUrl
     * @memberof AdminLoginResponse
     * @static
     * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
     * @returns {string} The default type url
     */
    AdminLoginResponse.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
        if (typeUrlPrefix === undefined) {
            typeUrlPrefix = "type.googleapis.com";
        }
        return typeUrlPrefix + "/AdminLoginResponse";
    };

    return AdminLoginResponse;
})();

$root.AdminResourceRemoveRequest = (function() {

    /**
     * Properties of an AdminResourceRemoveRequest.
     * @exports IAdminResourceRemoveRequest
     * @interface IAdminResourceRemoveRequest
     * @property {string|null} [credential] AdminResourceRemoveRequest credential
     * @property {string|null} [resourceKey] AdminResourceRemoveRequest resourceKey
     */

    /**
     * Constructs a new AdminResourceRemoveRequest.
     * @exports AdminResourceRemoveRequest
     * @classdesc Represents an AdminResourceRemoveRequest.
     * @implements IAdminResourceRemoveRequest
     * @constructor
     * @param {IAdminResourceRemoveRequest=} [properties] Properties to set
     */
    function AdminResourceRemoveRequest(properties) {
        if (properties)
            for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                if (properties[keys[i]] != null)
                    this[keys[i]] = properties[keys[i]];
    }

    /**
     * AdminResourceRemoveRequest credential.
     * @member {string} credential
     * @memberof AdminResourceRemoveRequest
     * @instance
     */
    AdminResourceRemoveRequest.prototype.credential = "";

    /**
     * AdminResourceRemoveRequest resourceKey.
     * @member {string} resourceKey
     * @memberof AdminResourceRemoveRequest
     * @instance
     */
    AdminResourceRemoveRequest.prototype.resourceKey = "";

    /**
     * Creates a new AdminResourceRemoveRequest instance using the specified properties.
     * @function create
     * @memberof AdminResourceRemoveRequest
     * @static
     * @param {IAdminResourceRemoveRequest=} [properties] Properties to set
     * @returns {AdminResourceRemoveRequest} AdminResourceRemoveRequest instance
     */
    AdminResourceRemoveRequest.create = function create(properties) {
        return new AdminResourceRemoveRequest(properties);
    };

    /**
     * Encodes the specified AdminResourceRemoveRequest message. Does not implicitly {@link AdminResourceRemoveRequest.verify|verify} messages.
     * @function encode
     * @memberof AdminResourceRemoveRequest
     * @static
     * @param {IAdminResourceRemoveRequest} message AdminResourceRemoveRequest message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    AdminResourceRemoveRequest.encode = function encode(message, writer) {
        if (!writer)
            writer = $Writer.create();
        if (message.credential != null && Object.hasOwnProperty.call(message, "credential"))
            writer.uint32(/* id 1, wireType 2 =*/10).string(message.credential);
        if (message.resourceKey != null && Object.hasOwnProperty.call(message, "resourceKey"))
            writer.uint32(/* id 2, wireType 2 =*/18).string(message.resourceKey);
        return writer;
    };

    /**
     * Encodes the specified AdminResourceRemoveRequest message, length delimited. Does not implicitly {@link AdminResourceRemoveRequest.verify|verify} messages.
     * @function encodeDelimited
     * @memberof AdminResourceRemoveRequest
     * @static
     * @param {IAdminResourceRemoveRequest} message AdminResourceRemoveRequest message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    AdminResourceRemoveRequest.encodeDelimited = function encodeDelimited(message, writer) {
        return this.encode(message, writer).ldelim();
    };

    /**
     * Decodes an AdminResourceRemoveRequest message from the specified reader or buffer.
     * @function decode
     * @memberof AdminResourceRemoveRequest
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @param {number} [length] Message length if known beforehand
     * @returns {AdminResourceRemoveRequest} AdminResourceRemoveRequest
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    AdminResourceRemoveRequest.decode = function decode(reader, length, error) {
        if (!(reader instanceof $Reader))
            reader = $Reader.create(reader);
        var end = length === undefined ? reader.len : reader.pos + length, message = new $root.AdminResourceRemoveRequest();
        while (reader.pos < end) {
            var tag = reader.uint32();
            if (tag === error)
                break;
            switch (tag >>> 3) {
            case 1: {
                    message.credential = reader.string();
                    break;
                }
            case 2: {
                    message.resourceKey = reader.string();
                    break;
                }
            default:
                reader.skipType(tag & 7);
                break;
            }
        }
        return message;
    };

    /**
     * Decodes an AdminResourceRemoveRequest message from the specified reader or buffer, length delimited.
     * @function decodeDelimited
     * @memberof AdminResourceRemoveRequest
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @returns {AdminResourceRemoveRequest} AdminResourceRemoveRequest
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    AdminResourceRemoveRequest.decodeDelimited = function decodeDelimited(reader) {
        if (!(reader instanceof $Reader))
            reader = new $Reader(reader);
        return this.decode(reader, reader.uint32());
    };

    /**
     * Verifies an AdminResourceRemoveRequest message.
     * @function verify
     * @memberof AdminResourceRemoveRequest
     * @static
     * @param {Object.<string,*>} message Plain object to verify
     * @returns {string|null} `null` if valid, otherwise the reason why it is not
     */
    AdminResourceRemoveRequest.verify = function verify(message) {
        if (typeof message !== "object" || message === null)
            return "object expected";
        if (message.credential != null && message.hasOwnProperty("credential"))
            if (!$util.isString(message.credential))
                return "credential: string expected";
        if (message.resourceKey != null && message.hasOwnProperty("resourceKey"))
            if (!$util.isString(message.resourceKey))
                return "resourceKey: string expected";
        return null;
    };

    /**
     * Creates an AdminResourceRemoveRequest message from a plain object. Also converts values to their respective internal types.
     * @function fromObject
     * @memberof AdminResourceRemoveRequest
     * @static
     * @param {Object.<string,*>} object Plain object
     * @returns {AdminResourceRemoveRequest} AdminResourceRemoveRequest
     */
    AdminResourceRemoveRequest.fromObject = function fromObject(object) {
        if (object instanceof $root.AdminResourceRemoveRequest)
            return object;
        var message = new $root.AdminResourceRemoveRequest();
        if (object.credential != null)
            message.credential = String(object.credential);
        if (object.resourceKey != null)
            message.resourceKey = String(object.resourceKey);
        return message;
    };

    /**
     * Creates a plain object from an AdminResourceRemoveRequest message. Also converts values to other types if specified.
     * @function toObject
     * @memberof AdminResourceRemoveRequest
     * @static
     * @param {AdminResourceRemoveRequest} message AdminResourceRemoveRequest
     * @param {$protobuf.IConversionOptions} [options] Conversion options
     * @returns {Object.<string,*>} Plain object
     */
    AdminResourceRemoveRequest.toObject = function toObject(message, options) {
        if (!options)
            options = {};
        var object = {};
        if (options.defaults) {
            object.credential = "";
            object.resourceKey = "";
        }
        if (message.credential != null && message.hasOwnProperty("credential"))
            object.credential = message.credential;
        if (message.resourceKey != null && message.hasOwnProperty("resourceKey"))
            object.resourceKey = message.resourceKey;
        return object;
    };

    /**
     * Converts this AdminResourceRemoveRequest to JSON.
     * @function toJSON
     * @memberof AdminResourceRemoveRequest
     * @instance
     * @returns {Object.<string,*>} JSON object
     */
    AdminResourceRemoveRequest.prototype.toJSON = function toJSON() {
        return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
    };

    /**
     * Gets the default type url for AdminResourceRemoveRequest
     * @function getTypeUrl
     * @memberof AdminResourceRemoveRequest
     * @static
     * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
     * @returns {string} The default type url
     */
    AdminResourceRemoveRequest.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
        if (typeUrlPrefix === undefined) {
            typeUrlPrefix = "type.googleapis.com";
        }
        return typeUrlPrefix + "/AdminResourceRemoveRequest";
    };

    return AdminResourceRemoveRequest;
})();

export default $root;
