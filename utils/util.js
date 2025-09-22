export var style;

export const initStyle = () => {
  const rect = wx.getMenuButtonBoundingClientRect();
  const info = wx.getWindowInfo();
  // const device = wx.getDeviceInfo()
  // const ios = device.system.startsWith('iOS')
  style = {
    // ios,
    innerPaddingRight: `padding-right: ${info.windowWidth - rect.left}px`,
    safeAreaTop:
      `padding-top: ${(info.safeArea.top || info.statusBarHeight ||
        info.screenTop)}px`,
  };
};

export const map = (arr, iteratee) => {
  let index = -1;
  const len = arr.length;
  const result = new Array(len);
  while (++index < len) {
    result[index] = iteratee(arr[index]);
  }
  return result;
};

export const foreach = (arr, iteratee) => {
  let index = -1;
  const len = arr.length;
  while (++index < len) {
    iteratee(arr[index]);
  }
};
