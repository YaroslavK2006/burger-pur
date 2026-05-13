import Admin from '../page/Admin'
import Main from '../page/Main'
import Profile from '../page/Profile'
import {
    ADMIN_ROUTE,
    MAIN_ROUTE, 
    PROFILE_ROUTE,
    ADMIN_PRODUCT_ROUTE,
    ADMIN_CATEGORY_ROUTE,
    ADMIN_TAG_ROUTE,
    ADMIN_INGREDIENTS_ROUTE,
    ADMIN_SLIDE_IMG_ROUTE,
    CART_ROUTE,
    ADMIN_ORDERS_ROUTE,
    POLITICK_ROUTE,
    MENU_ROUTE,
    ADMIN_BANNER_ROUTE
} from './path'
import AdminProducts from '../page/AdminProducts'
import AdminCategories from '../page/AdminCategories'
import AdminTag from '../page/AdminTag'
import AdminIngredients from '../page/AdminIngredients'
import AdminSlides from '../page/AdminSlides'
import Cart from '../page/Cart'
import AdminOrders from '../page/AdminOrders'
import path from 'path'
import Politick from '../page/Politick'
import { Component } from 'react'
import Menu from '../page/Menu'
import AdminBanner from '../page/AdminBanner'

export const publicRoutes = [
    {
        path: MAIN_ROUTE,
        Component: Main
    },
    {
        path: CART_ROUTE,
        Component: Cart
    },
    {
        path: POLITICK_ROUTE,
        Component: Politick
    },
    {
        path: MENU_ROUTE,
        Component: Menu
    }
]

export const guestRoutes = [
    {
        path: MAIN_ROUTE,
        Component: Main
    },
    {
        path: CART_ROUTE,
        Component: Cart
    },
    {
        path: POLITICK_ROUTE,
        Component: Politick
    }

    
]

export const userRoutes = [

    {
        path: PROFILE_ROUTE,
        Component: Profile
    },
]

export const adminRoutes = [
    {
        path: ADMIN_ROUTE,
        Component: Admin
    },
    {
        path: ADMIN_PRODUCT_ROUTE,
        Component: AdminProducts
    },
    {
        path: ADMIN_CATEGORY_ROUTE,
        Component: AdminCategories
    },
    {
        path: ADMIN_TAG_ROUTE,
        Component: AdminTag
    },
    {
        path: ADMIN_INGREDIENTS_ROUTE,
        Component: AdminIngredients
    },
    {
        path: ADMIN_SLIDE_IMG_ROUTE,
        Component: AdminSlides
    },
    {
        path: ADMIN_ORDERS_ROUTE,
        Component: AdminOrders
    },
    {
        path: ADMIN_BANNER_ROUTE,
        Component: AdminBanner
    }
]