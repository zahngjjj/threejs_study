
import EmptyRouterView from "@/components/RouterView/EmptyRouterView.vue"
const routes = [
  {
    path: "/",
    name: "index",
    component: () => import('@/views/home/home.vue'),
    meta: {
      title: "首页",
      activePath: "/"
    }
  },
  {
    path: "/base",
    component: EmptyRouterView,
    meta: {
      title: "基础"
    },
    children: [
      {
        path: 'init',
        name: "base_init",
        component: () => import("@/views/base/init.vue"),
        meta: {
          title: "初始化",
          activePath: "/base/init"

        }
      },
      {
        path: 'drawLine',
        name: "base_drawLine",
        component: () => import("@/views/base/drawLine.vue"),
        meta: {
          title: "画线",
          activePath: "/base/drawLine"

        }
      },
      {
        path: 'drawBox',
        name: "base_drawBox",
        component: () => import("@/views/base/drawBox.vue"),
        meta: {
          title: "画立方体",
          activePath: "/base/drawBox"

        }
      },
      {
        path: 'bufferGeometry',
        name: "base_BufferGeometry",
        component: () => import("@/views/base/BufferGeometry_test.vue"),
        meta: {
          title: "BufferGeometry",
          activePath: "/base/bufferGeometry"

        }
      },
      {
        path: 'meshBasicMaterial',
        name: "MeshBasicMaterial",
        component: () => import("@/views/base/MeshBasicMaterial.vue"),
        meta: {
          title: "MeshBasicMaterial",
          activePath: "/base/meshBasicMaterial"

        }
      },
      {
        path: 'fog',
        name: "Fog",
        component: () => import("@/views/base/fog.vue"),
        meta: {
          title: "雾",
          activePath: "/base/fog"

        }
      },

      {
        path: 'clickEvent',
        name: "ClickEvent",
        component: () => import("@/views/base/clickEvent.vue"),
        meta: {
          title: "点击事件",
          activePath: "/base/clickEvent"

        }
      },
      
      {
        path: 'tween',
        name: "Tween",
        component: () => import("@/views/base/tween.vue"),
        meta: {
          title: "补间动画",
          activePath: "/base/tween"

        }
      },
      {
        path: 'load3Dmodel',
        name: "base_load3Dmodel",
        component: () => import("@/views/base/load3Dmodel.vue"),
        meta: {
          title: "3D模型",
          activePath: "/base/load3Dmodel"

        }
      },
      {
        path: 'skybox',
        name: "base_skybox",
        component: () => import("@/views/base/skybox.vue"),
        meta: {
          title: "天空盒",
          activePath: "/base/skybox"

        }
      },

    ]

  },
  {
    path: "/particle",
    component: EmptyRouterView,
    meta: {
      title: "粒子系统"
    },
    children: [
      {
        path: 'fire',
        name: "particle_fire",
        component: () => import("@/views/particle/fire.vue"),
        meta: {
          title: "火焰",
          activePath: "/particle/fire"

        }
      },


    ]

  },
  {
    path: "/example",
    component: EmptyRouterView,
    meta: {
      title: "场景示例"
    },
    children: [
      {
        path: 'vr',
        name: "example_vr",
        component: () => import("@/views/example/vr.vue"),
        meta: {
          title: "vr看房",
          activePath: "/example/vr"

        }
      },
      {
        path: 'island',
        name: "example_island",
        component: () => import("@/views/example/island.vue"),
        meta: {
          title: "岛屿",
          activePath: "/example/island"

        }
      },
      {
        path: 'park',
        name: "example_park",
        component: () => import("@/views/example//park/park.vue"),
        meta: {
          title: "园区",
          activePath: "/example/park"
        }
      },
    ]

  },
];

export default routes