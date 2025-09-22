// components/card-cate/card-cate.js
Component({
  properties: { 
    url: {
      type: String,
    },
    text: {
      type: String,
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
