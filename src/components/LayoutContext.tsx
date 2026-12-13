import { createContext,useContext } from "react";
import { type LayoutConfig, type ConfigActionDispatcher,type ConfigStateDispatcher, AntdRouterDispatcher } from "./typings";
import { DefaultAvater, DefaultBrandLogo } from "./LayoutDefault";

// define config
export function defineConfig(config:LayoutConfig):LayoutConfig {
    return config
}

export const LAYOUT_ASIDE_KEY = Symbol("LayoutAside")
export const LAYOUT_CONTENT_KEY = Symbol("LayoutContent")
export const LAYOUT_HEADER_KEY = Symbol("LayoutHeader")
export const LAYOUT_BACKGROUND_KEY = Symbol("LayoutBackground")

export const defaultConfig:LayoutConfig = {
    headerHeight:50,
    asideWidth:260,
    layoutType:"leftMenu",
    collapsedPosition:"bottom",
    avatarPosition:"rightTop",
    theme:"system",
    visibleBreadcrumbIcon:"none",
    primaryColor:"#417ffb",
    brandInfo:{
        "name":"Adminui.dev",
        "logo":<DefaultBrandLogo />,
        "title":"@adminui-dev/antd-layout",
        "url":"https://adminui.dev"
    },
    userInfo:{
        "avatar":<DefaultAvater />,
        "uid":"AdminUI",
        "title":"zhouwenqi@me.com"
    }
}

const LayoutActionContext = createContext<ConfigActionDispatcher>({   
    setLayoutConfig:()=>{},
    setLocale:()=>{}
})

const LayoutStateContext = createContext<ConfigStateDispatcher>({
    locale:"en-US",
    languages:[],
    layoutConfig:{},
    themeSkinMap:{"system":[],"custom":[]}
})

const LayoutRouterContext = createContext<AntdRouterDispatcher>({
    matchMenuData:()=>undefined
})

export const createConfigActionContext = () => LayoutActionContext
export const createConfigStateContext = () => LayoutStateContext
export const createLayoutRouterContext = () => LayoutRouterContext
export const useConfigState=()=> useContext(LayoutStateContext)
export const useConfigAction=()=> useContext(LayoutActionContext)
export const useLayoutRouter=()=>useContext(LayoutRouterContext)
export const useTheme=()=>{
    const context = useConfigState()
    return context.layoutConfig.theme
 }