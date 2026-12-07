/**
 * Copyright 2018 Google Inc. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *     http://www.apache.org/licenses/LICENSE-2.0
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */

// If the loader is already loaded, just stop.
if (!self.define) {
  let registry = {};

  // Used for `eval` and `importScripts` where we can't get script URL by other means.
  // In both cases, it's safe to use a global var because those functions are synchronous.
  let nextDefineUri;

  const singleRequire = (uri, parentUri) => {
    uri = new URL(uri + ".js", parentUri).href;
    return registry[uri] || (
      
        new Promise(resolve => {
          if ("document" in self) {
            const script = document.createElement("script");
            script.src = uri;
            script.onload = resolve;
            document.head.appendChild(script);
          } else {
            nextDefineUri = uri;
            importScripts(uri);
            resolve();
          }
        })
      
      .then(() => {
        let promise = registry[uri];
        if (!promise) {
          throw new Error(`Module ${uri} didn’t register its module`);
        }
        return promise;
      })
    );
  };

  self.define = (depsNames, factory) => {
    const uri = nextDefineUri || ("document" in self ? document.currentScript.src : "") || location.href;
    if (registry[uri]) {
      // Module is already loading or loaded.
      return;
    }
    let exports = {};
    const require = depUri => singleRequire(depUri, uri);
    const specialDeps = {
      module: { uri },
      exports,
      require
    };
    registry[uri] = Promise.all(depsNames.map(
      depName => specialDeps[depName] || require(depName)
    )).then(deps => {
      factory(...deps);
      return exports;
    });
  };
}
define(['./workbox-afac4cd2'], (function (workbox) { 'use strict';

  self.skipWaiting();
  workbox.clientsClaim();
  /**
   * The precacheAndRoute() method efficiently caches and responds to
   * requests for URLs in the manifest.
   * See https://goo.gl/S9QRab
   */
  workbox.precacheAndRoute([{
    "url": "logo.jpg",
    "revision": "9335f3f0fce1abd4994734367535e3c4"
  }, {
    "url": "kfk.css",
    "revision": "e2b60fc23db6980b2dd2a84f77e785f6"
  }, {
    "url": "kfk-app.js",
    "revision": "55541b1f3e611b61645e931288cdb423"
  }, {
    "url": "index.html",
    "revision": "ae4755242296d998cd32dce95321be35"
  }, {
    "url": "config.js",
    "revision": "5594a9c43f09f41e63640f6919adbd66"
  }, {
    "url": "catalog.js",
    "revision": "cbdab0c67419e9e31f35d94e96d3718a"
  }, {
    "url": "icons/icon-maskable-512.png",
    "revision": "2dd47fc8e6a591551b11d2e2ef6acb5d"
  }, {
    "url": "icons/icon-512.png",
    "revision": "e9d2068fd8a8b935a4fa642b46757840"
  }, {
    "url": "icons/icon-192.png",
    "revision": "30c12eb6aa15d60e097ebea49c401008"
  }, {
    "url": "icons/apple-touch-icon.png",
    "revision": "bf5c4dde47bb79bc7daf3437de03f713"
  }, {
    "url": "cat/zz.webp",
    "revision": "89d5ead6b218a2e6f3a12dca1069b330"
  }, {
    "url": "cat/bel.webp",
    "revision": "e1ce3fe16170f062089b1e535e35ee41"
  }, {
    "url": "cat/ic/g25.webp",
    "revision": "39294ab94f780a0503186ddd4d44a276"
  }, {
    "url": "cat/ic/g24.webp",
    "revision": "5586f828e2ff52b0fca691000cb50523"
  }, {
    "url": "cat/ic/g23.webp",
    "revision": "188c4789d8e09a5251d5428c33530fec"
  }, {
    "url": "cat/ic/g22.webp",
    "revision": "6cd0d26f26624572168c02e538679883"
  }, {
    "url": "cat/ic/g21.webp",
    "revision": "c01c7550082090333db19c1d1d024673"
  }, {
    "url": "cat/ic/g20.webp",
    "revision": "5d155b57b9adc55d9c33a762c88e29c0"
  }, {
    "url": "cat/ic/g19.webp",
    "revision": "bc80764162ec5fbb6613eef2bd491e73"
  }, {
    "url": "cat/ic/g18.webp",
    "revision": "45472293348dfd7a754389d19831648d"
  }, {
    "url": "cat/ic/g17.webp",
    "revision": "e401716216d7a5edc43e757665aaed7c"
  }, {
    "url": "cat/ic/g16.webp",
    "revision": "f3fa19da3f64dd18f88454bdb37d0b33"
  }, {
    "url": "cat/ic/g15.webp",
    "revision": "9fe85d92fb5cd7b20538bc52953bed0f"
  }, {
    "url": "cat/ic/g14.webp",
    "revision": "4236743453d2c391b2f8c8f677b6699d"
  }, {
    "url": "cat/ic/g12.webp",
    "revision": "91014e4d51e1911d417f1520b0db7240"
  }, {
    "url": "cat/ic/g11.webp",
    "revision": "4166af921539f2fdc0323b14f10113be"
  }, {
    "url": "cat/ic/g10.webp",
    "revision": "9cfa9fedf2e480881de5b71cf90174ab"
  }, {
    "url": "cat/ic/g09.webp",
    "revision": "b336f6ada4141c39717b18f8ca1f0990"
  }, {
    "url": "cat/ic/g08.webp",
    "revision": "0877e0d4410d19cd5584d24f2707c901"
  }, {
    "url": "cat/ic/g07.webp",
    "revision": "43a0f3cfce21fbf45b44992c211aa4a5"
  }, {
    "url": "cat/ic/g06.webp",
    "revision": "ccc7620f39404e62218398ba2083f478"
  }, {
    "url": "cat/ic/g05.webp",
    "revision": "6498bb772a26a4c0ec054a6f82fa58fd"
  }, {
    "url": "cat/ic/g04.webp",
    "revision": "dec5e59b29cc2e2e3edce1eab588c747"
  }, {
    "url": "cat/fz/p58.webp",
    "revision": "fd18dd352ee57e72d9e5709c529b7806"
  }, {
    "url": "cat/fz/p57.webp",
    "revision": "c84c2a6d0e55a56feef9b6c28289b419"
  }, {
    "url": "cat/fz/p56.webp",
    "revision": "3bdf1052337118e4508eeb9619966d7c"
  }, {
    "url": "cat/fz/p55.webp",
    "revision": "bcd956b2861a48ebe11c7f87ac8c2017"
  }, {
    "url": "cat/fz/p54.webp",
    "revision": "e346df54d159a2b255d9ccf86d515915"
  }, {
    "url": "cat/fz/p53.webp",
    "revision": "1445e5e977d0bc12f5b6ced48beb6eb8"
  }, {
    "url": "cat/fz/p52.webp",
    "revision": "7e8858085f5a73b81899809b57bf8796"
  }, {
    "url": "cat/fz/p51.webp",
    "revision": "9a7809080ddf5dec9ae93dbb93f7de67"
  }, {
    "url": "cat/fz/p49.webp",
    "revision": "4a3474ea33d3a8c942cd3d45a8f4d84d"
  }, {
    "url": "cat/fz/p48.webp",
    "revision": "500f86d4d765353106ec1ae1f7e3118a"
  }, {
    "url": "cat/fz/p47.webp",
    "revision": "78447d8d72ec0208c72ade08109826c8"
  }, {
    "url": "cat/fz/p46.webp",
    "revision": "f426060afa1a0e919d67c1e64920eb04"
  }, {
    "url": "cat/fz/p45.webp",
    "revision": "cba96c696cdd92fa08304d652f8940cd"
  }, {
    "url": "cat/fz/p44.webp",
    "revision": "39f13c12227ac889c1f2762a8b8089a6"
  }, {
    "url": "cat/fz/p42.webp",
    "revision": "607e88a0c6acb1a3cef44d922d275d35"
  }, {
    "url": "cat/fz/p41.webp",
    "revision": "406c85d8f35a4d31f0ab84d70f551cdf"
  }, {
    "url": "cat/fz/p40.webp",
    "revision": "87646f45309d6bb722a9d397a21f63fa"
  }, {
    "url": "cat/fz/p39.webp",
    "revision": "5a4e36f87961f658d97f50357d5d92e2"
  }, {
    "url": "cat/fz/p37.webp",
    "revision": "865cc8bf0b18ef04ac2b8d8590cb2697"
  }, {
    "url": "cat/fz/p36.webp",
    "revision": "7c82fdd0cda15fd26418dde9a24a38a3"
  }, {
    "url": "cat/fz/p35.webp",
    "revision": "5c87c8b07f6c87c6934f077c4229b48d"
  }, {
    "url": "cat/fz/p34.webp",
    "revision": "083395d7f356e50aac53059937d48e90"
  }, {
    "url": "cat/fz/p33.webp",
    "revision": "4f138056f9db07fc3779b2f5aca3d3f2"
  }, {
    "url": "cat/fz/p32.webp",
    "revision": "fdc0cad0738ac01559a6f5951b255c7f"
  }, {
    "url": "cat/fz/p30.webp",
    "revision": "a9884312d52d357c80b7cbb727e94cc8"
  }, {
    "url": "cat/fz/p29.webp",
    "revision": "028a6cd5f4380cfe6e63ef441734c46b"
  }, {
    "url": "cat/fz/p28.webp",
    "revision": "efab8cf0d1ca5327192fe6c0a7218d80"
  }, {
    "url": "cat/fz/p27.webp",
    "revision": "aef9d37e9402363052b7d6b49c43c96a"
  }, {
    "url": "cat/fz/p26.webp",
    "revision": "6e6790cd002d5c1028658d2ed7150d2d"
  }, {
    "url": "cat/fz/p25.webp",
    "revision": "4e24a8b18d20e9525fcb5e7c0f3ead45"
  }, {
    "url": "cat/fz/p24.webp",
    "revision": "f8672e9e9d86dffce8d63d6a13dd5a77"
  }, {
    "url": "cat/fz/p23.webp",
    "revision": "5ccac547d1213df537bf87a8ce7e2406"
  }, {
    "url": "cat/fz/p22.webp",
    "revision": "5cdd208f33894343deecf55c272a5d50"
  }, {
    "url": "cat/fz/p21.webp",
    "revision": "3d6463dd37161d766879a1e7ce536018"
  }, {
    "url": "cat/fz/p20.webp",
    "revision": "7ea64afac19ee757faad15addc926629"
  }, {
    "url": "cat/fz/p19.webp",
    "revision": "87d7be68dc54d5b3198df9f008e3a82d"
  }, {
    "url": "cat/fz/p18.webp",
    "revision": "4f4aa1cedccb76b3379d988542dac212"
  }, {
    "url": "cat/fz/p17.webp",
    "revision": "036ab30259ac1d5c431f32d5882a9873"
  }, {
    "url": "cat/fz/p16.webp",
    "revision": "aa60c77042bfc36da524b392977878bd"
  }, {
    "url": "cat/fz/p15.webp",
    "revision": "342de77df384c0c81212f06c120b3702"
  }, {
    "url": "cat/fz/p14.webp",
    "revision": "094c1e68d888b8a9f07c71c116d0efd0"
  }, {
    "url": "cat/fz/p13.webp",
    "revision": "8d2390c68d96b774a152f4c255f8153f"
  }, {
    "url": "cat/fz/p12.webp",
    "revision": "47a2b74d001ec633909867e63c51de66"
  }, {
    "url": "cat/fz/p10.webp",
    "revision": "43b3ad25665ea76cd84e86ce10daae39"
  }, {
    "url": "cat/fz/p09.webp",
    "revision": "b871c9971d68111d1bef2194f37672bd"
  }, {
    "url": "cat/fz/p08.webp",
    "revision": "ad671e26287bf2b1f022a036e0d37309"
  }, {
    "url": "cat/fz/p07.webp",
    "revision": "e947450d58c20efec25a8801ff98f60e"
  }, {
    "url": "cat/fz/p06.webp",
    "revision": "7e423e8d1796320812b7192602eb4310"
  }, {
    "url": "cat/fz/p05.webp",
    "revision": "f5d6162b53af4ad928954e684f18791a"
  }, {
    "url": "assets/workbox-window.prod.es5-Bd17z0YL.js",
    "revision": null
  }, {
    "url": "assets/web-BdwlSAY0.js",
    "revision": null
  }, {
    "url": "assets/index-Bi6gpLrC.css",
    "revision": null
  }, {
    "url": "assets/index-BNXnU2Uu.js",
    "revision": null
  }, {
    "url": "assets/aistudio/Screenshot_2026-12-08-01-23-48-92_40deb401b9ffe8e1df2f1cc5ba480b12_cb75782d.jpg",
    "revision": null
  }, {
    "url": "assets/aistudio/Screenshot_2026-12-08-01-19-57-39_40deb401b9ffe8e1df2f1cc5ba480b12_68306c9d.jpg",
    "revision": null
  }, {
    "url": "assets/aistudio/Screenshot_2026-12-08-00-59-10-57_40deb401b9ffe8e1df2f1cc5ba480b12_433d5db8.jpg",
    "revision": null
  }, {
    "url": "assets/aistudio/Screenshot_2026-12-08-00-57-13-83_40deb401b9ffe8e1df2f1cc5ba480b12_631ae5b4.jpg",
    "revision": null
  }, {
    "url": "assets/aistudio/Screenshot_2026-12-08-00-55-23-28_40deb401b9ffe8e1df2f1cc5ba480b12_f1102a68.jpg",
    "revision": null
  }, {
    "url": "assets/aistudio/Screenshot_2026-12-08-00-46-31-93_40deb401b9ffe8e1df2f1cc5ba480b12_1da08516.jpg",
    "revision": null
  }, {
    "url": "assets/aistudio/Screenshot_2026-12-08-00-42-41-67_40deb401b9ffe8e1df2f1cc5ba480b12_cc293d8c.jpg",
    "revision": null
  }, {
    "url": "assets/aistudio/Screenshot_2026-12-08-00-35-08-57_40deb401b9ffe8e1df2f1cc5ba480b12_0a7f1e19.jpg",
    "revision": null
  }, {
    "url": "assets/aistudio/Screenshot_2026-12-08-00-30-55-08_40deb401b9ffe8e1df2f1cc5ba480b12_e0140dd7.jpg",
    "revision": null
  }, {
    "url": "assets/aistudio/Screenshot_2026-12-08-00-12-21-14_40deb401b9ffe8e1df2f1cc5ba480b12_e9de2fa3.jpg",
    "revision": null
  }, {
    "url": "assets/aistudio/Screenshot_2026-12-08-00-12-15-78_2898975216a37391cb4213ed0a22adce_d72437d2.jpg",
    "revision": null
  }, {
    "url": "assets/aistudio/Screenshot_2026-12-08-00-04-30-19_40deb401b9ffe8e1df2f1cc5ba480b12_7f954822.jpg",
    "revision": null
  }, {
    "url": "assets/aistudio/Screenshot_2026-12-07-20-56-55-63_5734e8eb49b4234b62f913f831715b0f_0b7dda68.jpg",
    "revision": null
  }, {
    "url": "catalog.js",
    "revision": "cbdab0c67419e9e31f35d94e96d3718a"
  }, {
    "url": "config.js",
    "revision": "5594a9c43f09f41e63640f6919adbd66"
  }, {
    "url": "kfk-app.js",
    "revision": "55541b1f3e611b61645e931288cdb423"
  }, {
    "url": "kfk.css",
    "revision": "e2b60fc23db6980b2dd2a84f77e785f6"
  }, {
    "url": "logo.jpg",
    "revision": "9335f3f0fce1abd4994734367535e3c4"
  }, {
    "url": "cat/bel.webp",
    "revision": "e1ce3fe16170f062089b1e535e35ee41"
  }, {
    "url": "cat/zz.webp",
    "revision": "89d5ead6b218a2e6f3a12dca1069b330"
  }, {
    "url": "icons/apple-touch-icon.png",
    "revision": "bf5c4dde47bb79bc7daf3437de03f713"
  }, {
    "url": "icons/icon-192.png",
    "revision": "30c12eb6aa15d60e097ebea49c401008"
  }, {
    "url": "icons/icon-512.png",
    "revision": "e9d2068fd8a8b935a4fa642b46757840"
  }, {
    "url": "icons/icon-maskable-512.png",
    "revision": "2dd47fc8e6a591551b11d2e2ef6acb5d"
  }, {
    "url": "cat/fz/p05.webp",
    "revision": "f5d6162b53af4ad928954e684f18791a"
  }, {
    "url": "cat/fz/p06.webp",
    "revision": "7e423e8d1796320812b7192602eb4310"
  }, {
    "url": "cat/fz/p07.webp",
    "revision": "e947450d58c20efec25a8801ff98f60e"
  }, {
    "url": "cat/fz/p08.webp",
    "revision": "ad671e26287bf2b1f022a036e0d37309"
  }, {
    "url": "cat/fz/p09.webp",
    "revision": "b871c9971d68111d1bef2194f37672bd"
  }, {
    "url": "cat/fz/p10.webp",
    "revision": "43b3ad25665ea76cd84e86ce10daae39"
  }, {
    "url": "cat/fz/p12.webp",
    "revision": "47a2b74d001ec633909867e63c51de66"
  }, {
    "url": "cat/fz/p13.webp",
    "revision": "8d2390c68d96b774a152f4c255f8153f"
  }, {
    "url": "cat/fz/p14.webp",
    "revision": "094c1e68d888b8a9f07c71c116d0efd0"
  }, {
    "url": "cat/fz/p15.webp",
    "revision": "342de77df384c0c81212f06c120b3702"
  }, {
    "url": "cat/fz/p16.webp",
    "revision": "aa60c77042bfc36da524b392977878bd"
  }, {
    "url": "cat/fz/p17.webp",
    "revision": "036ab30259ac1d5c431f32d5882a9873"
  }, {
    "url": "cat/fz/p18.webp",
    "revision": "4f4aa1cedccb76b3379d988542dac212"
  }, {
    "url": "cat/fz/p19.webp",
    "revision": "87d7be68dc54d5b3198df9f008e3a82d"
  }, {
    "url": "cat/fz/p20.webp",
    "revision": "7ea64afac19ee757faad15addc926629"
  }, {
    "url": "cat/fz/p21.webp",
    "revision": "3d6463dd37161d766879a1e7ce536018"
  }, {
    "url": "cat/fz/p22.webp",
    "revision": "5cdd208f33894343deecf55c272a5d50"
  }, {
    "url": "cat/fz/p23.webp",
    "revision": "5ccac547d1213df537bf87a8ce7e2406"
  }, {
    "url": "cat/fz/p24.webp",
    "revision": "f8672e9e9d86dffce8d63d6a13dd5a77"
  }, {
    "url": "cat/fz/p25.webp",
    "revision": "4e24a8b18d20e9525fcb5e7c0f3ead45"
  }, {
    "url": "cat/fz/p26.webp",
    "revision": "6e6790cd002d5c1028658d2ed7150d2d"
  }, {
    "url": "cat/fz/p27.webp",
    "revision": "aef9d37e9402363052b7d6b49c43c96a"
  }, {
    "url": "cat/fz/p28.webp",
    "revision": "efab8cf0d1ca5327192fe6c0a7218d80"
  }, {
    "url": "cat/fz/p29.webp",
    "revision": "028a6cd5f4380cfe6e63ef441734c46b"
  }, {
    "url": "cat/fz/p30.webp",
    "revision": "a9884312d52d357c80b7cbb727e94cc8"
  }, {
    "url": "cat/fz/p32.webp",
    "revision": "fdc0cad0738ac01559a6f5951b255c7f"
  }, {
    "url": "cat/fz/p33.webp",
    "revision": "4f138056f9db07fc3779b2f5aca3d3f2"
  }, {
    "url": "cat/fz/p34.webp",
    "revision": "083395d7f356e50aac53059937d48e90"
  }, {
    "url": "cat/fz/p35.webp",
    "revision": "5c87c8b07f6c87c6934f077c4229b48d"
  }, {
    "url": "cat/fz/p36.webp",
    "revision": "7c82fdd0cda15fd26418dde9a24a38a3"
  }, {
    "url": "cat/fz/p37.webp",
    "revision": "865cc8bf0b18ef04ac2b8d8590cb2697"
  }, {
    "url": "cat/fz/p39.webp",
    "revision": "5a4e36f87961f658d97f50357d5d92e2"
  }, {
    "url": "cat/fz/p40.webp",
    "revision": "87646f45309d6bb722a9d397a21f63fa"
  }, {
    "url": "cat/fz/p41.webp",
    "revision": "406c85d8f35a4d31f0ab84d70f551cdf"
  }, {
    "url": "cat/fz/p42.webp",
    "revision": "607e88a0c6acb1a3cef44d922d275d35"
  }, {
    "url": "cat/fz/p44.webp",
    "revision": "39f13c12227ac889c1f2762a8b8089a6"
  }, {
    "url": "cat/fz/p45.webp",
    "revision": "cba96c696cdd92fa08304d652f8940cd"
  }, {
    "url": "cat/fz/p46.webp",
    "revision": "f426060afa1a0e919d67c1e64920eb04"
  }, {
    "url": "cat/fz/p47.webp",
    "revision": "78447d8d72ec0208c72ade08109826c8"
  }, {
    "url": "cat/fz/p48.webp",
    "revision": "500f86d4d765353106ec1ae1f7e3118a"
  }, {
    "url": "cat/fz/p49.webp",
    "revision": "4a3474ea33d3a8c942cd3d45a8f4d84d"
  }, {
    "url": "cat/fz/p51.webp",
    "revision": "9a7809080ddf5dec9ae93dbb93f7de67"
  }, {
    "url": "cat/fz/p52.webp",
    "revision": "7e8858085f5a73b81899809b57bf8796"
  }, {
    "url": "cat/fz/p53.webp",
    "revision": "1445e5e977d0bc12f5b6ced48beb6eb8"
  }, {
    "url": "cat/fz/p54.webp",
    "revision": "e346df54d159a2b255d9ccf86d515915"
  }, {
    "url": "cat/fz/p55.webp",
    "revision": "bcd956b2861a48ebe11c7f87ac8c2017"
  }, {
    "url": "cat/fz/p56.webp",
    "revision": "3bdf1052337118e4508eeb9619966d7c"
  }, {
    "url": "cat/fz/p57.webp",
    "revision": "c84c2a6d0e55a56feef9b6c28289b419"
  }, {
    "url": "cat/fz/p58.webp",
    "revision": "fd18dd352ee57e72d9e5709c529b7806"
  }, {
    "url": "cat/ic/g04.webp",
    "revision": "dec5e59b29cc2e2e3edce1eab588c747"
  }, {
    "url": "cat/ic/g05.webp",
    "revision": "6498bb772a26a4c0ec054a6f82fa58fd"
  }, {
    "url": "cat/ic/g06.webp",
    "revision": "ccc7620f39404e62218398ba2083f478"
  }, {
    "url": "cat/ic/g07.webp",
    "revision": "43a0f3cfce21fbf45b44992c211aa4a5"
  }, {
    "url": "cat/ic/g08.webp",
    "revision": "0877e0d4410d19cd5584d24f2707c901"
  }, {
    "url": "cat/ic/g09.webp",
    "revision": "b336f6ada4141c39717b18f8ca1f0990"
  }, {
    "url": "cat/ic/g10.webp",
    "revision": "9cfa9fedf2e480881de5b71cf90174ab"
  }, {
    "url": "cat/ic/g11.webp",
    "revision": "4166af921539f2fdc0323b14f10113be"
  }, {
    "url": "cat/ic/g12.webp",
    "revision": "91014e4d51e1911d417f1520b0db7240"
  }, {
    "url": "cat/ic/g14.webp",
    "revision": "4236743453d2c391b2f8c8f677b6699d"
  }, {
    "url": "cat/ic/g15.webp",
    "revision": "9fe85d92fb5cd7b20538bc52953bed0f"
  }, {
    "url": "cat/ic/g16.webp",
    "revision": "f3fa19da3f64dd18f88454bdb37d0b33"
  }, {
    "url": "cat/ic/g17.webp",
    "revision": "e401716216d7a5edc43e757665aaed7c"
  }, {
    "url": "cat/ic/g18.webp",
    "revision": "45472293348dfd7a754389d19831648d"
  }, {
    "url": "cat/ic/g19.webp",
    "revision": "bc80764162ec5fbb6613eef2bd491e73"
  }, {
    "url": "cat/ic/g20.webp",
    "revision": "5d155b57b9adc55d9c33a762c88e29c0"
  }, {
    "url": "cat/ic/g21.webp",
    "revision": "c01c7550082090333db19c1d1d024673"
  }, {
    "url": "cat/ic/g22.webp",
    "revision": "6cd0d26f26624572168c02e538679883"
  }, {
    "url": "cat/ic/g23.webp",
    "revision": "188c4789d8e09a5251d5428c33530fec"
  }, {
    "url": "cat/ic/g24.webp",
    "revision": "5586f828e2ff52b0fca691000cb50523"
  }, {
    "url": "cat/ic/g25.webp",
    "revision": "39294ab94f780a0503186ddd4d44a276"
  }, {
    "url": "manifest.webmanifest",
    "revision": "538c571ea45b0196af3c63411eaa4fae"
  }], {});
  workbox.cleanupOutdatedCaches();
  workbox.registerRoute(new workbox.NavigationRoute(workbox.createHandlerBoundToURL("index.html")));
  workbox.registerRoute(/^https:\/\/fonts\.googleapis\.com\/.*/i, new workbox.CacheFirst({
    "cacheName": "google-fonts-cache",
    plugins: [new workbox.ExpirationPlugin({
      maxEntries: 10,
      maxAgeSeconds: 31536000
    }), new workbox.CacheableResponsePlugin({
      statuses: [0, 200]
    })]
  }), 'GET');
  workbox.registerRoute(/^https:\/\/fonts\.gstatic\.com\/.*/i, new workbox.CacheFirst({
    "cacheName": "gstatic-fonts-cache",
    plugins: [new workbox.ExpirationPlugin({
      maxEntries: 10,
      maxAgeSeconds: 31536000
    }), new workbox.CacheableResponsePlugin({
      statuses: [0, 200]
    })]
  }), 'GET');

}));
