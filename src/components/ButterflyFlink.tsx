import type { ButterflyFriendGroup } from "../config"

export interface ButterflyFlinkProps {
  groups: ButterflyFriendGroup[]
}

export function ButterflyFlinkView({ groups }: ButterflyFlinkProps) {
  return (
    <div class="bf-flink flink">
      {groups.map((group) => (
        <section class="flink-group">
          <h2 class="flink-name">{group.class_name}</h2>
          {group.class_desc && <div class="flink-desc">{group.class_desc}</div>}
          <div class="flink-list">
            {group.link_list.map((item) => (
              <div class="flink-list-item">
                <a href={item.link} title={item.name} target="_blank" rel="noopener noreferrer">
                  <div class="flink-item-icon">
                    <img
                      src={item.avatar}
                      alt={item.name}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div class="flink-item-info">
                    <div class="flink-item-name">{item.name}</div>
                    <div class="flink-item-desc" title={item.descr}>
                      {item.descr}
                    </div>
                  </div>
                </a>
              </div>
            ))}
          </div>
        </section>
      ))}
    </div>
  )
}
