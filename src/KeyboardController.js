import { Controller } from "jsnes";

// Mapping keyboard code to [controller, button]
const KEYS = {
  88: [1, Controller.BUTTON_A, "K"], // X
  89: [1, Controller.BUTTON_B, "J"], // Y (Central European keyboard)
  90: [1, Controller.BUTTON_B, "J"], // Z
  17: [1, Controller.BUTTON_SELECT, "F"], // Right Ctrl
  13: [1, Controller.BUTTON_START, "H"], // Enter
  38: [1, Controller.BUTTON_UP, "W"], // Up
  40: [1, Controller.BUTTON_DOWN, "S"], // Down
  37: [1, Controller.BUTTON_LEFT, "A"], // Left
  39: [1, Controller.BUTTON_RIGHT, "D"], // Right
  103: [2, Controller.BUTTON_A, "Enter"], // Num-7
  105: [2, Controller.BUTTON_B, "3"], // Num-9
  99: [2, Controller.BUTTON_SELECT, "1"], // Num-3
  97: [2, Controller.BUTTON_START, "2"], // Num-1
  104: [2, Controller.BUTTON_UP, "↑"], // Num-8
  98: [2, Controller.BUTTON_DOWN, "↓"], // Num-2
  100: [2, Controller.BUTTON_LEFT, "←"], // Num-4
  102: [2, Controller.BUTTON_RIGHT, "→"], // Num-6
};

export default class KeyboardController {
  constructor(options) {
    this.onButtonDown = options.onButtonDown;
    this.onButtonUp = options.onButtonUp;
  }

  loadKeys = () => {
    var keys;
    try {
      keys = localStorage.getItem("keys");
      if (keys) {
        keys = JSON.parse(keys);
      }
    } catch (e) {
      console.log("Failed to get keys from localStorage.", e);
    }

    this.keys = keys || KEYS;
  };

  setKeys = (newKeys) => {
    try {
      localStorage.setItem("keys", JSON.stringify(newKeys));
      this.keys = newKeys;
    } catch (e) {
      console.log("Failed to set keys in localStorage");
    }
  };

  handleKeyDown = (e) => {
    var key = this.keys[e.keyCode];
    if (key) {
      this.onButtonDown(key[0], key[1]);
      e.preventDefault();
    }
  };

  handleKeyUp = (e) => {
    var key = this.keys[e.keyCode];
    if (key) {
      this.onButtonUp(key[0], key[1]);
      e.preventDefault();
    }
  };

  handleKeyPress = (e) => {
    e.preventDefault();
  };
}
