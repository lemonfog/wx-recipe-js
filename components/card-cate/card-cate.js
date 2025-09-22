// components/card-cate/card-cate.js
Component({
  properties: { 
    url: {
      type: String,
    },
    text: {
      type: String,
    },
    type: { // 1 2 3
      type: Number,
    },
    index: { //
      type: Number,
    },
  },
  data: {},
  methods: {
    goto() {
      wx.navigateTo({
        url: this.data.url,
      });
    },
  },
});
