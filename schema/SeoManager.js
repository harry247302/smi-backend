const { boolean } = require("joi");
const { default: mongoose } = require("mongoose");

const SeoManager = mongoose.Schema({
    page_title: {
        type: String
    },
    metaDes: {
        type: String
    },
    cannicalUrl: {
        type: String
    },
    tags: {
        type: [String],
        default: []
    },
    metaKeywords: {
        type: String
    },
    ogTitle: {
        type: String
    },
    ogDes: {
        type: String
    },
    OgImageUrl: {
        type: String
    },
    OgType: {
        type: String,
        default: "website"
    },
    hreflang: {
        type: String,
        default: "en-us"
    },
    mobileFriendly: {
        type: String,
        default: "yes"
    },
    xmlSitemap: {
        type: String
    },
    ampUrl: {
        type: String
    },
    copyright: {
        type: String
    },
    contentAuthor: {
        type: String
    },
    googleSiteVerification: {
        type: String
    },
    schemaMaprkup: {
        type: String
    },
    cspHeader: {
        type: String
    },
    enableHTTP3: {
        type: Boolean,
        default: false
    },
    OgImageWidth:{
  type: String
    },
    OgImageHeight:{
  type: String
    },

    OgImageType:{
  type: String
    },
    enableBrotli: {
        type: Boolean,
        default: false
    },
    securityTxt: {
        type: String
    },
    robotsMeta: {
        index: {
            type: Boolean,
            default: false
        },
        follow: {
            type: Boolean,
            default: false
        }
    },

})

const seoManager = mongoose.model("seoManager", SeoManager)
module.exports = seoManager

// const mongoose = require('mongoose');

// const PageMetaSchema = new mongoose.Schema({
//   page: { type: String, required: true },
//   pageSlug:{ type: String, required: true },
//   title: { type: String, required: true },
//   metaKeywords: { type: [String], default: [] },
//   description: { type: String, required: true },
//   canonicalUrl: { type: String },

//   language: { type: String, default: "en-US" },
//   geoRegion: { type: String, default: "" },

//   ogTitle: { type: String },
//   ogType: { type: String, default: "website" },
//   ogDescription: { type: String },
//   ogImageUrl: { type: String },
//   ogSiteName: { type: String },

//   twitterCard: { type: String },
//   twitterSite: { type: String },
//   twitterCreator: { type: String },
//   twitterTitle: { type: String },
//   twitterDescription: { type: String },
//   twitterImageUrl: { type: String },

//   schemaMarkup: { type: String },

//   hreflang: { type: String, default: "en-us" },
//   mobileFriendly: { type: String, default: "yes" },
//   xmlSitemap: { type: String },
//   copyright: { type: String },
//   contentAuthor: { type: String },

//   breadcrumbSchema: { type: Boolean, default: false },
//   ampUrl: { type: String },

//   securityTxt: { type: String },
//   cspHeader: { type: String },

//   googleSiteVerification: { type: String },


//   createdBy: { type: String, required: true },
//   updatedBy: { type: String },

// }, { timestamps: true });

// module.exports = mongoose.model('PageMeta', PageMetaSchema);