// models/Url.js
const mongoose = require('mongoose');

const urlSchema = new mongoose.Schema(
  {
    shortId : {
        type : String,
        required : true,
        unique : true,
    },
    originalUrl : {
        type : String,
        required : true,
        // we don't need to put  unique here as multiple shortIds can map to same originalUrl
    },
    visitHistory : [ // Why to create this : To track when the URL was accessed
        {
            timestamp : {
                type : Date,
            },
        }
    ],

  },
  { timestamps: true } // automatically adds createdAt and updatedAt fields
);

const Url = mongoose.model('Url', urlSchema); 
module.exports = Url;