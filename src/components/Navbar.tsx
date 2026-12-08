import type { ComponentChildren } from "preact"
import { isMenuGroup, type ButterflyNavConfig } from "../config"
import { ButterflyIcon } from "../icons"

export interface NavbarProps {
  siteTitle: string
  nav: ButterflyNavConfig
  searchSlot?: ComponentChildren
  darkmodeSlot?: ComponentChildren
}

export function ButterflyNavbar({ siteTitle, nav, searchSlot, darkmodeSlot }: NavbarProps) {
  const displayTitle = nav.displayTitle ?? true
  return (
    <>
      <nav id="nav" aria-label="站点导航">
        <span id="blog-info">
          <a class="nav-site-title" href="/">
            {nav.logo && <img class="site-icon" src={nav.logo} alt={siteTitle} />}
            {displayTitle && <span class="site-name">{siteTitle}</span>}
          </a>
        </span>

        <div id="menus">
          {searchSlot && <div class="bf-nav-tools bf-nav-search">{searchSlot}</div>}

          <div class="menus_items">
            {nav.menu.map((item) =>
              isMenuGroup(item) ? (
                <div class="menus_item">
                  <span class="site-page group" tabIndex={0}>
                    {item.icon && <ButterflyIcon name={item.icon} />}
                    <span>{item.label}</span>
                    <ButterflyIcon name="chevron-down" className="bf-chevron" />
                  </span>
                  <ul class="menus_item_child">
                    {item.children.map((child) => (
                      <li>
                        <a
                          class="site-page child"
                          href={child.href}
                          target={child.external ? "_blank" : undefined}
                          rel={child.external ? "noopener noreferrer" : undefined}
                        >
                          {child.icon && <ButterflyIcon name={child.icon} />}
                          <span>{child.label}</span>
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : (
                <div class="menus_item">
                  <a
                    class="site-page"
                    href={item.href}
                    target={item.external ? "_blank" : undefined}
                    rel={item.external ? "noopener noreferrer" : undefined}
                  >
                    {item.icon && <ButterflyIcon name={item.icon} />}
                    <span>{item.label}</span>
                  </a>
                </div>
              ),
            )}
          </div>

          {darkmodeSlot && <div class="bf-nav-tools bf-nav-darkmode">{darkmodeSlot}</div>}

          <button
            id="toggle-menu"
            type="button"
            aria-label="打开菜单"
            aria-expanded="false"
            aria-controls="bf-drawer"
          >
            <ButterflyIcon name="bars" />
          </button>
        </div>
      </nav>

      <div id="bf-drawer-mask" class="bf-drawer-mask" aria-hidden="true" />
      <aside id="bf-drawer" class="bf-drawer" aria-label="移动端菜单">
        <div class="bf-drawer-header">
          <span>{siteTitle}</span>
          <button id="bf-drawer-close" class="bf-drawer-close" type="button" aria-label="关闭菜单">
            <ButterflyIcon name="close" />
          </button>
        </div>
        <ul class="bf-drawer-list">
          {nav.menu.map((item) =>
            isMenuGroup(item) ? (
              <li>
                <div class="bf-drawer-group-title">
                  {item.icon && <ButterflyIcon name={item.icon} />}
                  <span>{item.label}</span>
                </div>
                <ul class="bf-drawer-sublist">
                  {item.children.map((child) => (
                    <li>
                      <a
                        href={child.href}
                        target={child.external ? "_blank" : undefined}
                        rel={child.external ? "noopener noreferrer" : undefined}
                      >
                        {child.icon && <ButterflyIcon name={child.icon} />}
                        <span>{child.label}</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </li>
            ) : (
              <li>
                <a
                  href={item.href}
                  target={item.external ? "_blank" : undefined}
                  rel={item.external ? "noopener noreferrer" : undefined}
                >
                  {item.icon && <ButterflyIcon name={item.icon} />}
                  <span>{item.label}</span>
                </a>
              </li>
            ),
          )}
        </ul>
      </aside>
    </>
  )
}
