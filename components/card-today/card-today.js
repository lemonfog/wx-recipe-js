// components/card-today/card-today.js
import { fetch} from "../../utils/fetch";
import { foreach } from "../../utils/util";
Component({
  properties: {
    title: {
      type: String,
    },
    classId: {
      type: Number,
    },
  },
  lifetimes: { 
    ready(){ 
      this.init();
    }
  },
  data: {
    list: [],
    loading: false,
  },
  methods: {
    async init() {
      if (this.data.loading == true) return;
      this.setData({ loading: true });
      const data = await fetch("recipesPairing", { classId: this.data.classId })
        .finally(() => this.setData({ loading: false }));
      foreach(data.list,i=>i.pic=i.pic.replace('http:','https:'))
      this.setData({ list: data.list });
    },
    goto({ mark }) {
      wx.navigateTo({
        url: `/pages/detail/detail?id=${mark.id}&name=${mark.name}`,
      });
    },
  },
});
