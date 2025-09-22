// components/input-search.js
Component({
  properties: {
    show: {
      type: Boolean,
      value: true,
    },
    tip: {
      type: String,
    },
  },
  data: {
    keyword: "",
  },
  methods: {
    change(e) {
      this.setData({ keyword: e.detail.value });
    },
    submit() {
      wx.hideKeyboard();
      this.triggerEvent("submit", this.data.keyword);
    },
  },
});
