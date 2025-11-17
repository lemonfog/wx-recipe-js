const base = 'https://test.muxia.fun/'

export var token = ""; 

export const baseFetch = async (options) =>
  new Promise((resolve, reject) =>
    wx.request({
      dataType: "json",
      success(res) {
        if (res.data.code == 200) return resolve(res.data.data);
        wx.showToast({
          title: res.data.msg,
        });
        reject(res.data.msg);
      },
      fail(res) {
        wx.showToast({
          title: res.errMsg,
        });
        reject(res.errMsg);
      },
      ...options,
    })
  );
/**
 * @param {'getCateRecipeList' | 'getRecipeDetail' | 'getCateList' | 'recipesPairing' | 'searchRecipeList' | 'hotSearch'} method
 * @param {Partial<{id: number,classId: number,parentId: number,page: number,pageSize: number,keyword: string,}>} body
 */
export const fetch = (method, body) =>
  baseFetch({
    url: base + method,
    method: "POST",
    data:{...body,token}
  });

export const sign = async () => {
  try { 
    const user = wx.getStorageSync("user");
    token = JSON.parse(user).token;  
  } catch (error) { 
    const data = await fetch('sign') 
    token = data.token;
    wx.setStorage({
      key: "user",
      data: JSON.stringify(data),
    }); 
  }
};
