// components/nav-bar/nav-bar.js
import { style } from "../../utils/util";
Component({
  properties: {
    text: {
      type: String,
    },
    backcolor: {
      type: String,
      value: "black",
    },
    showbg: {
      type: Boolean,
      value: true,
    },
    back: {
      type: Boolean,
      value: true,
    },
    delta: { // back为true的时候，返回的页面深度
      type: Number,
      value: 1,
    },
  },
  data: {},
  methods: {
    back() {
      const data = this.data;
      if (data.delta) {
        wx.navigateBack({
          delta: data.delta,
        });
      }
      this.triggerEvent("back", { delta: data.delta }, {});
    },
  },
  lifetimes: {
    attached() {
      this.setData(style);
    },
  },
});
