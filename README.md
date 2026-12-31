<p align="center">
  <img src="./assets/readme/hero.svg" width="100%" alt="Tachyon — 面向 OpenWrt 与 Entware 的路由分流、隧道与流量编排套件">
</p>

<p align="center">
  <a href="https://github.com/Dushnilin/tachyon/releases"><img src="https://img.shields.io/github/v/release/Dushnilin/tachyon?include_prereleases&color=38bdf8&labelColor=19191b" alt="Latest Release"></a>
  <a href="https://openwrt.org/"><img src="https://img.shields.io/badge/openwrt-23.05%20%7C%2024.10%20%7C%2025.x%20%7C%20snapshot-232325?labelColor=19191b" alt="OpenWrt Compatibility"></a>
  <a href="docs/en/01-installation.md#entware-keenetic-asuswrt-merlin-padavan-generic-entware"><img src="https://img.shields.io/badge/entware-keenetic%20%7C%20merlin%20%7C%20padavan-232325?labelColor=19191b" alt="Entware Compatibility"></a>
  <a href="https://github.com/Dushnilin/tachyon-core"><img src="https://img.shields.io/badge/engine-tachyon--core%20(pure%20rust)-232325?labelColor=19191b" alt="Routing Engine"></a>
  <a href="https://github.com/Dushnilin/tachyon-lists"><img src="https://img.shields.io/badge/lists-tachyon--lists%20(143)-232325?labelColor=19191b" alt="Tachyon Lists"></a>
  <a href="https://t.me/tachyon_proxy"><img src="https://img.shields.io/badge/telegram-%40tachyon__proxy-232325?labelColor=19191b" alt="Telegram Channel"></a>
  <a href="./LICENSE"><img src="https://img.shields.io/github/license/Dushnilin/tachyon?color=232325&labelColor=19191b" alt="License"></a>
</p>

<p align="center">
  <sub><b>简体中文</b> · <a href="README.en.md">English</a> · <a href="README.ru.md">Русский</a> · <a href="https://dushnilin.github.io/tachyon/">文档站</a> · <a href="docs/en/README.md">Markdown</a> · <a href="https://github.com/Dushnilin/tachyon-core">tachyon-core</a> · <a href="https://github.com/Dushnilin/tachyon-lists">tachyon-lists</a> · <a href="https://boosty.to/tachyon">Boosty</a></sub>
</p>

---

**Tachyon 2.0** — 面向 **OpenWrt**（`23.05`、`24.10`、`25.x`、`SNAPSHOT`、`nftables`）与 **Entware**（Keenetic NDMS、Asuswrt-Merlin、Padavan、Generic Entware、`iptables` + `ipset`）路由器的网络流量编排、选择性路由与加密隧道套件。`2.0` 分支已全面迁移到统一的 **Pure Rust** 技术栈（`zero-c-crypto`，不依赖 C/FFI，也不依赖外部解释器）。

统一的控制守护进程 `tachyon`（OpenWrt 位于 `/usr/bin/tachyon`，Entware 位于 `/opt/bin/tachyon`）集成了 Web 面板（`:1680/` + LuCI 启动器）、路由与防火墙配置器、带 Last-Known-Good（`LKG`）确认的自治 Watchdog、**AI Doctor** 自诊断子系统、**Telegram 机器人**、**HTTP REST Agent API** 以及 **MCP 服务器**（12 个工具、6 个资源）。网络连接、DNS 与包去同步（`Outbound Desync`）由原生内核 **[tachyon-core](https://github.com/Dushnilin/tachyon-core)** 处理（空闲时约 4.2 MiB 内存），无需第三方代理引擎或外部分段守护进程。

---

## 文档

**Tachyon 2.0（Full 与 Light）** 的完整用户与工程手册（含 Web 界面截图）可在文档站与仓库中查看：**[文档站（RU）](https://dushnilin.github.io/tachyon/)** · **[English Docs](https://dushnilin.github.io/tachyon/en/)** · **[GitHub 目录](docs/en/README.md)**。

<p align="center">
  <img src="./docs/images/ru/01-dashboard.webp" width="92%" alt="Tachyon 2.0 Web 界面 — 主界面">
</p>

| 章节 | 说明 |
|:---|:---|
| [00 — Full 与 Light 版本](docs/en/00-editions-full-vs-light.md) | 模块矩阵、RAM/Flash 要求、与 `tachyon-core` 的配套关系，以及无损切换 |
| [01 — 安装与从 1.x 迁移](docs/en/01-installation.md) | OpenWrt（`opkg` / `apk`）与 Entware（Keenetic/Merlin/Padavan）要求、`install.sh` 参数（`--light`）、`uninstall.sh`、从 1.x 导入 |
| [02 — 快速上手](docs/en/02-quickstart.md) | 登录 LuCI 与 `:1680/`、`Ctrl+K` 与 `Alt+P`、18 套主题、仪表盘组件、连接向导与路由验证 |
| [03 — 出站源与协议](docs/en/03-outbounds-protocols.md) | 通过 `tachyon-core` 的订阅、链接、`amnezia_config`（`vpn://`）、`AmneziaWG 2.0–3.1`、`WARP`、`FPTN`、`TewFai`、`CSQTT/WDTT`、`Tor`、`Tailscale` |
| [04 — 分段、条件、.trs 列表与均衡器](docs/en/04-routing-sections-balancers.md) | 规则优先级、`fail_policy`、`anycast_ip_overrides`、Selective TProxy、带 `expression` 的条件、`.trs` 集合、12 种均衡模式 |
| [05 — DNS、FakeIP、Hosts 与 AdGuard Home](docs/en/05-dns-hosts-adguard.md) | DoH/DoT/DoQ/`tdns://`（cert pinning）、Bootstrap/Fallback、FakeIP + NCSI、DNS Speed Test、`adguard_hosts` 编译器与拦截统计 |
| [06 — 入站服务器与 Tailscale](docs/en/06-inbound-servers-tailscale.md) | 搭建服务器（`VLESS Reality`、`AWG`、`TewFai`、`WDTT` 等）、`Auto-configure`、二维码/订阅 `/sub/:token`、内置 Tailscale |
| [界面 — 仪表盘与外壳](docs/en/ui-01-dashboard.md) | 菜单（20 个页面）、快捷键（`Ctrl+K`、`Alt+P`）、连接向导以及全部 8 个组件 + `Tailscale` |
| [界面 — 路由](docs/en/ui-02-routing.md) | 详解 `分段`、`节点与订阅`（26 种类型）、`条件` 与 `均衡器`（12 种模式）三个标签页 |
| [界面 — 客户端与服务器](docs/en/ui-03-clients-servers.md) | `家庭档案`、`家长控制`、`访客模式`、QoS 与 `入站服务器`（23 种协议） |
| [界面 — 分析](docs/en/ui-04-analytics.md) | `诊断`（遥测、17 项 Doctor 检查、7 个模糊测试标签页）与 `会话监控` |
| [界面 — 设置：网络与服务](docs/en/ui-05-settings-network.md) | `仪表盘与界面`、`DNS 与防护`、`网络与 TUN`（eBPF/TUN/CAKE）与 `服务与端口` |
| [界面 — 设置：系统与 AI](docs/en/ui-06-settings-system.md) | `组件与内核`、`列表更新`、`AI 与 Watchdog`、`Telegram 机器人` 与 `高级设置` |
| [07 — 包去同步与模糊测试器](docs/en/07-desync-fuzzer.md) | `tachyon-core` 中的原生 `desync`、分片/伪造参数、`Discord Desync`、`auto_tune`、7 个标签页与 12 套模糊测试集 |
| [08 — 设备、家长控制、访客模式与 QoS](docs/en/08-devices-parental-guest-qos.md) | LAN 设备清单、家庭档案、SafeSearch、DoH/DoT 拦截、时间表、访客隔离、SQM（`fq_codel`/CAKE）与 BBR |
| [09 — 监控、诊断与 AI](docs/en/09-monitoring-diagnostics-ai.md) | 实时会话（`活跃`/`已关闭`/`已拦截`）、DNS Block Stats、`Switch History`、17 项 Doctor 检查、Self-Heal 与 AI Doctor v4 |
| [10 — Telegram 机器人与集群管理](docs/en/10-telegram-bot.md) | Token、`admin_ids`、Long-Polling、聊天内导入、静默时段、`managed_routers`（最多 64 台路由器）、命令手册 |
| [11 — 更新、通道与系统设置](docs/en/11-updates-settings.md) | `auto`/`stable`/`beta`（`rc`）通道、自动更新计划、`component_backup_enabled`、NAND 闪存保护、TProxy/TUN、IPv6 |
| [12 — 故障排查与 FAQ](docs/en/12-troubleshooting-faq.md) | 分段隔离、DNS/泄漏诊断、`LKG` 回滚、Entware/Keenetic（PPE）诊断、RAM/Flash 优化、`support_bundle` |
| [13 — CLI 与配置参考](docs/en/13-cli-and-config.md) | `tachyon` 子命令、环境变量、OpenWrt/Entware 目录布局、`tachyon.yaml` 结构与 `tmpfs` 路径 |
| [14 — Agent REST API 与 MCP 服务器](docs/en/14-api-and-mcp.md) | 鉴权、`/api/agent/v1/*` 与 `/api/*` 端点、以 `stdio` 与 HTTP 接入 12 个工具与 6 个 MCP 资源 |
| [15 — 现成场景](docs/en/15-examples-scenarios.md) | 面向 Light 路由器、Full 网关、Entware、Outbound Desync 与按设备策略的分步配置 |
| [16 — 协议与格式参考](docs/en/16-protocols-reference.md) | `tachyon-core` 协议、传输、加密、`.trs`/`.srs` 集合与订阅格式的完整矩阵 |

---

<p align="center">
  <img src="./assets/readme/section-quickstart.svg" width="100%" alt="01 — 快速上手与事务化安装（install.sh）">
</p>

<p align="center">
  <img src="./assets/readme/install_terminal.svg" width="100%" alt="通过 install.sh 执行 Tachyon 事务化安装的命令">
</p>

在路由器的 SSH 会话中，通过事务化脚本 `install.sh` 一条命令即可完成安装：

```bash
wget -O /tmp/tachyon-setup.sh https://raw.githubusercontent.com/Dushnilin/tachyon/main/install.sh && sh /tmp/tachyon-setup.sh
```

如需非交互安装 `2.0` 构建（`--channel beta`）、显式指定 Entware 平台或空跑预演：

```bash
# 无交互安装当前 2.0 构建（beta / rc / stable）：
sh /tmp/tachyon-setup.sh -y --channel beta

# 安装到 Entware（Keenetic、Asuswrt-Merlin、Padavan）：
sh /tmp/tachyon-setup.sh -y --platform entware --root /opt

# 预检查，不修改路由器上的任何内容：
sh /tmp/tachyon-setup.sh --dry-run --channel beta
```

| 参数或机制 | 用途与行为 |
|:---|:---|
| `--platform <auto\|openwrt\|entware>` | 选择平台：`auto`（默认）、`openwrt` 或 `entware`（`--root <DIR>`，默认 `/opt`） |
| `--channel <auto\|stable\|beta>` | 选择 `2.0` 发布通道：`auto` 安装稳定版 `2.x`（若稳定版尚未发布则安装最新预发布版）；`--prerelease` 等价于 `--channel beta` |
| `--tag <vX.Y.Z>` | 安装精确的发布 tag（例如 `v2.0.0-beta.1` 或 `v2.0.0`） |
| `--format <auto\|apk\|ipk>` | 选择包格式：`apk`（OpenWrt 25+）、`ipk`（OpenWrt 23.05–24.10）或 Entware 上的 `.tar.gz` 归档 |
| `--arch <arch>` | 显式覆盖架构，不再自动检测 |
| `--proxy <URL>` / `--mirror <URL>` | 通过 HTTP/HTTPS/SOCKS5 代理（`TACHYON_PROXY`）或自定义 GitHub 镜像（`TACHYON_MIRROR`）下载 |
| `--reinstall` / `--repair` | 在现有配置上重装、重启服务并重建规则表 |
| `--skip-core` | 仅安装或更新 `tachyon` 包，不下载 `tachyon-core` 二进制 |
| 完整性校验（`sha256`） | 安装前按发布包的 `SHA256SUMS` 自动比对下载归档 |
| 自动导入 `1.x -> 2.0` | 在 OpenWrt 上把 `/etc/config/tachyon` 备份到 `/etc/tachyon/backup-pre-2.0/tachyon.uci`，并把设置迁移到 `/etc/tachyon/tachyon.yaml` |

### 支持的 OpenWrt 与 Entware 架构

`2.0` 分支的发布包针对 8 个目标平台静态构建，提供 `.apk`、`.ipk`（OpenWrt）与 `.tar.gz`（Entware）格式：

| 架构（`--arch`） | Rust 目标 triple（`musl`） | 典型设备 |
|:---|:---|:---|
| `x86_64` | `x86_64-unknown-linux-musl` | 迷你主机、虚拟机、x86 网关 |
| `i386_pentium4` | `i686-unknown-linux-musl` | 老式 32 位 x86 网关 |
| `aarch64` | `aarch64-unknown-linux-musl` | `aarch64_cortex-a53`、`cortex-a72`、Filogic 820/830、RPi 4/5、NanoPi R4S/R5S、Keenetic/Merlin ARM64 |
| `armv7` | `armv7-unknown-linux-musleabihf` | `arm_cortex-a7`、`cortex-a9`、`cortex-a15`、IPQ40xx、ARMv7 Entware |
| `armv6` | `arm-unknown-linux-musleabi` | `arm_arm1176jzf-s_vfp` 设备（EABI soft-float） |
| `riscv64` | `riscv64gc-unknown-linux-musl` | RISC-V 64 架构的开发板与路由器 |
| `mipsel` | `mipsel-unknown-linux-musl` | MT7620 / MT7621 / MT7628（`mipsel_24kc`，小端 soft-float，Keenetic MIPS） |
| `mips` | `mips-unknown-linux-musl` | Atheros / Qualcomm `mips_24kc`（大端 soft-float） |

> [!NOTE]
> `tachyon 2.0` 的原生构建工具链不支持 `mips64` 设备。

<details>
<summary><b>备用安装镜像与代理参数</b></summary>

<br>

```bash
# 镜像 1（jsDelivr CDN：cdn / gcore / fastly）：
wget -O /tmp/tachyon-setup.sh https://cdn.jsdelivr.net/gh/Dushnilin/tachyon@main/install.sh && sh /tmp/tachyon-setup.sh
wget -O /tmp/tachyon-setup.sh https://gcore.jsdelivr.net/gh/Dushnilin/tachyon@main/install.sh && sh /tmp/tachyon-setup.sh
wget -O /tmp/tachyon-setup.sh https://fastly.jsdelivr.net/gh/Dushnilin/tachyon@main/install.sh && sh /tmp/tachyon-setup.sh

# 镜像 2（gh-proxy.com / gh-proxy.org）：
wget -O /tmp/tachyon-setup.sh https://gh-proxy.com/https://raw.githubusercontent.com/Dushnilin/tachyon/main/install.sh && sh /tmp/tachyon-setup.sh
wget -O /tmp/tachyon-setup.sh https://gh-proxy.org/https://raw.githubusercontent.com/Dushnilin/tachyon/main/install.sh && sh /tmp/tachyon-setup.sh

# 镜像 3（ghfast.top）：
wget -O /tmp/tachyon-setup.sh https://ghfast.top/https://raw.githubusercontent.com/Dushnilin/tachyon/main/install.sh && sh /tmp/tachyon-setup.sh

# 通过外部代理或自定义镜像安装：
sh /tmp/tachyon-setup.sh --proxy socks5h://192.168.1.10:10808
sh /tmp/tachyon-setup.sh --proxy http://192.168.1.10:8080 --mirror https://gh-proxy.org/
```

</details>

---

<p align="center">
  <img src="./assets/readme/section-architecture.svg" width="100%" alt="02 — 架构与流量处理流水线">
</p>

<p align="center">
  <img src="./assets/readme/architecture.svg" width="100%" alt="Tachyon 流量分类与路由流水线示意图">
</p>

Tachyon 2.0 在 OpenWrt 上编译单张 **nftables** 表（`table inet TachyonTable`），或在 Entware 上生成 **`iptables` + `ipset`** 规则，并配合 Policy Routing（`ip rule` / 表 `100` 中的 `ip route`，TProxy 端口 `:1602`，LAN 标记 `0x20000000`、路由器自身流量标记 `0x10000000`）。不使用 `NFQUEUE` 队列，也不启动额外的本地代理守护进程——全部路由与连接处理都由 `tachyon-core` 完成：

| 处理环节 | 内核与守护进程中的机制 | 用途 |
|:---|:---|:---|
| **1. Direct WAN** | 绕过 TProxy 直出（旁路标记 `0x40000000`，`0 ms overhead`；开启 `selective_tproxy` 后直连 WAN 流量不进入 TProxy，保留内核 Flow Offloading） | 银行服务、政府门户、本地 CDN 与可信子网 |
| **2. 内置 Outbound Desync** | 集成在 `tachyon-core` 网络栈中（TCP/TLS/HTTP 与 UDP） | 自适应分片与包去同步（`fake_disorder`、`fake_split`、`tlsrec`、`oob`、`multi_split`、`gt1`–`gt4`、`anycast_ip_overrides`、`Discord Desync` 模板），无需外部守护进程 |
| **3. L4/L7 代理协议** | `tachyon-core` 中的客户端与负载均衡组 | 按分段、`.trs`/`.srs` 列表、子网与 MAC 选择性隧道：VLESS（Reality/XHTTP/Vision）、VMess、Trojan、Shadowsocks 2022、Hysteria2、TUIC、AnyTLS、NaiveProxy、Mieru、Snell、ShadowTLS、MASQUE、TrustTunnel、TewFai、OpenConnect、Tor |
| **4. L3/UDP 网络隧道** | 内置 `wireguard`、`awg`、`amnezia_config`、`warp`、`fptn`、`openvpn` 客户端 | 接入 AmneziaWG 配置（`2.0–3.1`、`.conf`、`vpn://`、CPS 参数 `i1`–`i5`/`j1`–`j3`）、WireGuard、Cloudflare WARP（`warp_proxy_section`）与 FPTN（`fwmark 0x00300000`） |
| **5. Mesh 与特殊传输** | `tailscale`、`csqtt` / `wdtt`、`socks5`、`http` | Tailscale 网络（`100.64.0.0/10` 与 MagicDNS `100.100.100.100`，旁路掩码 `0x00340000`）以及 CSQTT / WDTT v3 传输 |
| **6. Tachyon DNS** | `dnsmasq` -> `127.0.0.42#53`（Entware 上为 `:1053` redirect）+ FakeIP（`198.18.0.0/15`、`2001:2::/48`） | 通过 DoH、DoT、DoQ 与 `tdns://`（cert pinning）隔离解析域名，配合 NCSI 例外、兜底 bootstrap DNS 与应答防篡改 |

---

<p align="center">
  <img src="./assets/readme/section-subsystems.svg" width="100%" alt="03 — 子系统与功能模块">
</p>

### 1. 统一 Pure Rust 技术栈（`tachyon` + `tachyon-core`）

* **彻底摆脱脚本与 C 依赖**：二进制针对 `musl` 静态构建（Zero-C-Crypto——不使用 `openssl`、`ring`、`aws-lc` 与 `cc`），从而避免固件升级时的共享库冲突。
* **低内存占用**：`tachyon-core` 空闲时约占用 **4.2 MiB 内存**，并对编译后的 `.trs` 列表使用内存映射（`mmap`）。
* **配置安全应用**：变更经过 8 阶段事务引擎，`tmpfs` 中保留最多 20 个修订的 diff 切片，配有兜底 `fallback.json` 与 Last-Known-Good（`LKG`）机制。

---

### 2. 协议、订阅与分段均衡

* **丰富的出站协议**：VLESS（Reality、XHTTP、Vision）、VMess、Trojan、Shadowsocks（含 `2022-blake3-*`）、Hysteria2、TUIC、AnyTLS、ShadowTLS、NaiveProxy、Mieru（`TCP`/`UDP`）、Snell、MASQUE、TrustTunnel、TewFai、OpenConnect、Tor、OpenVPN、WireGuard、AmneziaWG（`2.0–3.1` 的 `.conf`、经 `amnezia_config` 的 `vpn://` 与混淆参数）、Cloudflare WARP、FPTN、CSQTT / WDTT v3、Tailscale、`outbound_json`、SOCKS5 与 HTTP。
* **通过 `tachyon-core` 处理订阅**：HTTP/HTTPS 拉取（可经 DoH 兜底与代理分段），支持 `happ://`、`v2raytun://`、`incy://`、跨订阅标签去重、HWID、uTLS/分片覆盖，并提取配额元数据。
* **12 种均衡模式**：`least_test`（`urltest`）、`stability`、`sticky`、`least_load`、`weighted`、`passive`、`hedged`、`throughput`、`quota`、`round_robin`、`failover` 与多级 `priority`（以及分段/仪表盘上的手动 `selector`）。
* **路由场景切换** *(完整版 `2.0.3+` / 测试版 `v2.0.3-beta.8+`，内核 `>= 0.7.5`，推荐 `0.7.6`)*：当 **WAN Failover** 或 OpenWrt **`mwan3`** 触发时（通过 `/etc/mwan3.user` 钩子，`0 毫秒` 内完成切换且不复制分段），自动或一键切换规则、节点、分段与策略（白名单模式下的 `split` <-> `full_tunnel`）；**Full** 与 **Light** 版本均支持。
* **内置密钥生成器（`crypto_gen`）**：生成 Cloudflare WARP 配置（`tachyon generate_warp`）、VLESS Reality 的 X25519 密钥对（`tachyon generate_reality_keypair`）、WireGuard/AmneziaWG 密钥（`tachyon generate_wg_keypair`）与 TLS 密钥（`tachyon generate_tls_keypair`），并提供 `/api/crypto/keygen` 端点。

---

### 3. Tachyon DNS 栈与 Hosts 子系统

* **FakeIP 池（`198.18.0.0/15` 与 `2001:2::/48`）**：无需阻塞等待外部 DNS 应答即可立即建立 TCP/UDP 会话，内置 13 条 NCSI/captive 例外。
* **通过 `tachyon-core` 处理 DNS 路由**：DoH、DoT、DoQ 与 `tdns://`（certificate pinning `pin`/`cert_sha256`），本地域拆分（含 Tailscale MagicDNS `100.100.100.100`），与 AdGuard Home 及 Entware DNS 协同（`redirect`/`override`）。
* **`.trs` 规则集与 `adguard_hosts` 编译器**：集成 `tachyon-lists` 目录（143 个分类），通过 `action = 'hosts'` 分段把 AdGuard/Hosts 规则四级编译为 `.trs`（`TSRS v2`），并提供 DNS 拦截统计面板。
* **DNS 延迟测量**：内置 `tachyon dns_benchmark` 与 `dns_speed_test`（1–32 个域名，最多 24 台服务器）。

---

### 4. 内置 Outbound Desync 与 Packet Fuzzer

* **在内核内部处理（`"type": "desync"`）**：与依赖外部进程和 `NFQUEUE` 队列的方案不同，首包的分段与改写直接在 `tachyon-core` 的出站环节完成。
* **支持的技巧**：`fake_disorder`、`fake_split`、`tlsrec`、`disorder`、`split`、`multi_split`、`oob`、`hostfakesplit` 模式，游戏 UDP 预设 `gt1`–`gt4` 与 `Discord Desync (TCP + UDP)` 模板；可配置 `split_pos`（`sni`、`midsld`、`1,sni`、`sni,endhost-1`）、`anycast_ip_overrides`、`fooling`（`badseq`、`badsum`、`md5`、`timestamp`）、`fake_ttl`、`fake_sni` / `sni_pool`、`wssize`、`seqovl`、`syndata`、`ipfrag` 以及 UDP/QUIC（`udp_fake`、`udp_repeats`、`udp_fake_ttl`、`udplen`）。
* **策略模糊测试器（`fuzzer`）**：7 个标签页（`Benchmark & Test`、`Path Inspector`、`Pattern Builder`、`My Strategies`、`AI Doctor RAG`、`History`、`L3 Scoreboard`）、4 种搜索模式、12 套内置测试集与 `ds_matrix_*` 矩阵，可通过 `tachyon fuzzer_start` 启动。

---

### 5. AI Doctor 自诊断、REST Agent API 与 MCP Server

<p align="center">
  <img src="./assets/readme/ai_doctor_showcase.svg" width="100%" alt="AI Doctor 诊断子系统、REST Agent API 与 MCP Server">
</p>

* **本地与 LLM 诊断（`src/diagnostics.rs`、`src/ai_doctor.rs`）**：
  * 通过 **17 项检查**（`tachyon doctor` / `tachyon global_check` / `tachyon explain` / `tachyon route_explain`）配合因果抑制来检查 `tachyon-core`、防火墙（`nftables`/`iptables`）、Bootstrap DNS、内存占用、系统时钟、订阅缓存、Entware/Keenetic PPE 状态与 `Flow Offloading` 冲突。
  * 智能体式 AI Doctor v4（3 种协议：`OpenAiCompat`、`Anthropic`、`Gemini`；8 个只读工具）以及本地 RAG（`tachyon ai_doctor` 与 `tachyon ai_doctor_last`）。
* **应急恢复与追踪**：`tachyon quick_fix restore_native_internet` 立即撤销流量劫持并恢复 WAN 直连；`tachyon rollback` 把配置回滚到 LKG 快照；`Blackbox` 转储保存在 `tmpfs`。
* **HTTP REST Agent API（`/api/agent/v1/*`）**：内置 HTTP 服务器，支持 Bearer 令牌 / 会话 / 本地 IPC 令牌鉴权，提供 `/api/agent/v1/openapi.json` 清单与 `/cgi-bin/tachyon-agent/*` 别名。
* **Model Context Protocol（`MCP`）**：12 个工具与 6 个资源（`tachyon://status`、`config-plan`、`doctor`、`health`、`anomalies`、`fixes-catalog`），支持 HTTP（`POST /api/agent/v1/mcp` 与 `POST /mcp`）与 `stdio`（`tachyon mcp`）。

<details>
<summary><b><code>src/diagnostics.rs</code> 中的自动修复代码（<code>tachyon quick_fix &lt;id&gt;</code>）</b></summary>

<br>

| 分类 | 快速修复标识符 |
|:---|:---|
| **服务与内存** | `doctor_fix`、`restart_core`（别名 `start_core`）、`start_tachyon_core`、`hot_reload_core`、`start_watchdog`、`optimize_memory`、`trim_core_memory`、`upgrade_core`、`rollback_core_binary`、`capture_blackbox` |
| **网络栈与 DNS** | `heal_network_stack`（`rebuild_rules`、`reset_firewall`）、`reconcile_nftables`、`reconcile_firewall`、`sync_flow_offload_guard`、`fix_bootstrap_dns`、`switch_to_doh`、`clear_dns_cache`（`restart_core_dns`）、`flush_core_dns`、`restart_tachyon_core_dns`、`fix_dnsmasq`、`fix_resolv_symlink`、`fix_wan_interface`（`fix_gateway`、`restart_network`）、`optimize_mtu`、`flush_conntrack`、`disable_flow_offloading`、`restore_native_internet`（`enable_safe_bypass`、`flush_nftables`） |
| **配置、池与系统** | `fix_system_time`、`update_subscriptions`（`restart_providers`）、`reset_outbound_pool`（`:<tag>`）、`restore_primary_failover`、`enable_autostart`、`enable_default_desync`、`rollback_known_good`（`fix_uci_config`、`restore_lkg`） |

</details>

---

### 6. 交互式 Telegram 管理机器人

<p align="center">
  <img src="./assets/readme/telegram_bot_showcase.svg" width="100%" alt="远程管理路由器的 Telegram 机器人">
</p>

* **遥测与内核控制**：`/status`（`/sysinfo`、`/core`）、`/start_core`、`/stop_core`、`/restart`（`/reload`）、`/trim_ram`、`/close_conns`、`/watchdog`。
* **路由、服务器与路由器集群**：`/sections`（`/sec`、`/rules`）、`/fptn`、`/sources`（`/subs`、`/outbounds`）、`/ping`、`/servers`（`/srv`）、`/routers`（最多 64 台路由器的集群）。
* **网络与 LAN 设备**：`/devices`、`/wol`、`/parental`、`/guest`、`/schedules`。
* **诊断、追踪与维护**：`/doctor`、`/fix`、`/ai_doctor`、`/logs`、`/support`、`/trace`、`/dns`、`/leak`、`/failover`、`/fuzzer`、`/updates`、`/update_lists`、`/snapshots`、`/backup`、`/lkg`、`/rollback`。
* **机器人设置与开关**：`/start`、`/menu`、`/help`、`/cancel`、`/toggles`（`/features`）、`/bot_settings`、`/lang`、`/name`、`/quiet`、`/notify`。

---

### 7. Watchdog、LKG 回滚与闪存保护

<p align="center">
  <img src="./assets/readme/watchdog_showcase.svg" width="100%" alt="Watchdog、进程核验与闪存保护">
</p>

* **自治 Watchdog 与 Reconciler（`src/core_mgr.rs`）**：监控 `tachyon-core` 的存活与 `nftables` / `iptables` 规则的时效性，在故障时自动恢复路由环路。
* **Last-Known-Good（`LKG`）观察**：应用变更后开启 180 秒确认窗口；一旦失去连通性，自动把状态回滚到已验证的配置。
* **NAND 闪存磨损防护（`write_file_if_changed`）**：写配置与列表前先按字节比对——内容相同就不重写闪存；`component_backup_enabled` 默认关闭（`false`），运行时缓存、`blackbox/` 与 diff 历史保存在 `tmpfs`（`/tmp`、`/var/run`）。
* **快照与迁移**：具名配置快照（`snapshot_save`、`snapshot_restore`、`snapshot_list`），以及在 OpenWrt 上自动导入 `1.x` 分段（`import-legacy`）。

---

### 8. 家长控制、时间配额与 Smart QoS

* **设备档案与时间表**：按 L2 MAC 地址设置访问规则、UI 中 6 个分类按钮、SafeSearch 模式、第三方 DoH 拦截，以及可跨零点的时段表。
* **每日配额与即时暂停**：统计每日已用分钟数（`daily_quota_minutes`、`used_minutes_today`），可对指定设备强制暂停访问（`/api/profiles/quota` 与机器人命令 `/parental`）。
* **流量优先级（Smart QoS / DSCP）**：在分段与路由条件规则中标记 DSCP，并管理队列调度（经 `smart_queue` 使用 `fq_codel`，`sqm_upload_kbps > 0` 时使用 CAKE，默认启用 `TCP BBR`）。

---

### 9. Web 界面与 LuCI 集成（TypeScript）

<p align="center">
  <img src="./assets/readme/luci_web_showcase.svg" width="100%" alt="基于 TypeScript 的 LuCI Web 界面">
</p>

* **统一界面 `:1680/` 与 LuCI 启动器**：控制面板由 `tachyon` 二进制自身在 `1680` 端口提供（路径 `/`），并嵌入 OpenWrt LuCI 菜单（`Services -> Tachyon`）。
* **界面能力**：**18 套内置主题**与自定义主题编辑器、**Command Palette（`Ctrl+K`）**、**Privacy Mode（`Alt+P`）**、可一键回滚的修订历史、8 个可配置仪表盘组件、连接向导（Outbound & Inbound）、分段编辑器、交互式 `desync` 策略模糊测试器、组件更新管理器（`auto`/`stable`/`beta` 通道）与家长控制设置。

---

<p align="center">
  <img src="./assets/readme/section-cli.svg" width="100%" alt="04 — CLI、REST API 与运维参考">
</p>

<p align="center">
  <img src="./assets/readme/cli_showcase.svg" width="100%" alt="CLI、HTTP REST Agent API 与 Model Context Protocol 控制面">
</p>

```bash
# 服务与版本管理
tachyon --version                               # 二进制与构建版本
tachyon status                                  # 守护进程、内核与分段状态
tachyon start | stop | reload | restart         # 管理控制面与规则
tachyon import-legacy                           # 导入 /etc/config/tachyon（1.x）到 JSON

# 本地与 AI 诊断、追踪与回滚
tachyon doctor [--fix]                          # 完整本地诊断（17 项检查）
tachyon diag [--raw]                            # 汇总状态诊断
tachyon global_check                            # 汇总健康报告（支持 masked 标记）
tachyon ai_doctor                               # 结合 LLM 的状态分析
tachyon ai_doctor_last                          # 输出上次保存的报告
tachyon quick_fix restore_native_internet       # 应急撤销劫持并恢复 WAN 直连
tachyon quick_fix clear_dns_cache               # 按标识符执行快速修复
tachyon rollback                                # 回滚到最近可用配置（LKG）
tachyon explain                                 # 逐步解释当前路由策略
tachyon route_explain <host_or_ip>              # 追踪域名/IP 的路由决策
tachyon config_plan                             # 查看配置编译计划
tachyon compile_config | compile_nft | compile_iptables
tachyon reconcile-net                           # 同步防火墙与路由规则
tachyon support_bundle                          # 收集诊断归档并脱敏密钥

# Outbound Desync 模糊测试器与 DNS 测试
tachyon fuzzer_strategies                       # 列出预设（24+）与矩阵策略
tachyon fuzzer_start <suite>                    # 启动策略模糊测试器
tachyon fuzzer_status | fuzzer_stop             # 查看状态与停止模糊测试器
tachyon fuzzer_apply <strategy_id>              # 应用选定的策略
tachyon fuzzer_history                          # 模糊测试器运行历史
tachyon dns_benchmark | dns-selftest            # DNS 解析器基准测试与本地自检

# 快照、列表、密钥生成器与 Telegram 机器人
tachyon snapshot_list                           # 列出已保存快照
tachyon snapshot_save my_working_setup          # 保存具名快照
tachyon snapshot_restore <file_or_name>         # 从快照恢复配置
tachyon list_update                             # 更新 .trs / .srs 规则
tachyon subscription_update                     # 更新机场订阅
tachyon hosts_list_update                       # 更新 Hosts 列表
tachyon generate_warp                           # 生成 Cloudflare WARP / WireGuard 配置
tachyon generate_reality_keypair                # 生成 VLESS Reality 的 X25519 密钥
tachyon generate_wg_keypair | generate_tls_keypair
tachyon telegram_status | telegram_diagnose | telegram_start | telegram_stop

# 面向 AI 智能体的接口（MCP 与 HTTP REST Agent API :1680）
tachyon mcp                                     # Model Context Protocol 服务器（JSON-RPC 2.0 stdio）
curl http://192.168.1.1:1680/api/agent/v1/health
curl http://192.168.1.1:1680/api/agent/v1/openapi.json
```

### 彻底卸载（`uninstall.sh`）

卸载脚本会停止服务、清理 `nftables`（`inet TachyonTable`）或 `iptables`/`ipset` 规则、删除 Policy Routing 表 `100`（`0x20000000` / legacy `0x04000000` / `0x10000000`）、重置 `tc qdisc`、清理 Entware/Keenetic/Merlin 钩子、在 OpenWrt 上恢复 `dnsmasq` 的默认设置，并保留备份（OpenWrt 上位于 `/etc/tachyon-backup-<timestamp>`，Entware 上位于 `${ENTWARE_ROOT}/etc/tachyon/tachyon.yaml.backup-<timestamp>`）：

```bash
wget -O /tmp/tachyon-uninstall.sh https://raw.githubusercontent.com/Dushnilin/tachyon/main/uninstall.sh && sh /tmp/tachyon-uninstall.sh
```

| 参数 | 作用 |
|:---|:---|
| `-y`、`--yes` | 非交互卸载，不再询问确认 |
| `--platform <auto\|openwrt\|entware>` | 显式指定卸载平台（Entware 用 `--root <DIR>`，默认 `/opt`） |
| `-p`、`--purge` | 连同配置文件、缓存与备份一起彻底卸载 |
| `--keep-binaries` | 在系统中保留已安装的 `tachyon-core` 二进制 |

<details>
<summary><b>通过备用镜像卸载的命令</b></summary>

<br>

```bash
# 镜像 1（jsdelivr.net CDN）：
wget -O /tmp/tachyon-uninstall.sh https://cdn.jsdelivr.net/gh/Dushnilin/tachyon@main/uninstall.sh && sh /tmp/tachyon-uninstall.sh

# 镜像 2（gh-proxy.com）：
wget -O /tmp/tachyon-uninstall.sh https://gh-proxy.com/https://raw.githubusercontent.com/Dushnilin/tachyon/main/uninstall.sh && sh /tmp/tachyon-uninstall.sh
```

</details>

---

## 相关项目与致谢

* **[tachyon-core](https://github.com/Dushnilin/tachyon-core)** — 纯 Rust 原生代理内核（空闲约 4.2 MiB 内存，Zero-C-Crypto，内置 Outbound Desync）。
* **[tachyon-lists](https://github.com/Dushnilin/tachyon-lists)** — 自动把 143 个域名与子网分类编译、去重为 `.trs`、`.srs`、`.json` 与 `.lst` 格式。
* **[FPTN (@fptn-project)](https://github.com/fptn-project/fptn)** — 基于 WebSocket/TLS 的 L3 隧道协议与生态。

---

## 支持项目开发

如果 Tachyon 对你的工作有帮助，可以支持项目发展：

* **Boosty：** [boosty.to/tachyon](https://boosty.to/tachyon)
* **СБП（Ozon Bank）：** [finance.ozon.ru/apps/sbp/ozonbankpay/019af2ed-d158-77a9-a698-2805a5e61be5](https://finance.ozon.ru/apps/sbp/ozonbankpay/019af2ed-d158-77a9-a698-2805a5e61be5)
* **俄罗斯银行卡与 СБП（CloudTips）：** [pay.cloudtips.ru/p/449c5ef9](https://pay.cloudtips.ru/p/449c5ef9)
* **Bitcoin（BTC）：** `bc1q9ehdv7y9g948jejyflkq7xmau3tytgunxgh35h`
* **Ethereum（ETH / ERC-20）：** `0x6CB7a4547eD62EF64990D5C6B5D9fdA58EB223E6`
* **TON：** `UQDPhLRjMz5KltDLACAT3YXXHDVEtIDOHky2i33ZIOtsMEoR`
* **Solana（SOL）：** `3csTGaNeU9KjhCKHEKAU3XLS5UfVjEeBVhXihpsETZwh`

---

## 法律信息与免责声明

**免责声明：**

1. **软件用途。** `Tachyon` 是一款通用技术工具，用于 OpenWrt 与 Entware 路由器的网络流量路由、负载均衡、网络连接诊断、信息安全保障，以及构建加密的企业与个人通信通道（VPN）。
2. **遵守法律。** 本软件并非为违反俄罗斯联邦法律（包括第 149-ФЗ 号《信息、信息技术与信息保护法》）或任何其他司法辖区法律之目的而创建、设计或分发，也不用于非法获取依法受限的信息资源访问权限。
3. **风险自负。** 作者与权利人不会提供任何代理/VPN 服务器、通信节点、订阅、访问密钥或现成路由列表。本软件按“原样”（`AS IS`）提供。任何安装、配置与使用均完全由用户自行发起、自担风险，并由用户承担全部唯一责任。权利人对用户的行为、所选择的配置以及使用本软件产生的任何后果不承担责任。

<p align="center">
  <img src="./assets/readme/footer_tachyon.svg" width="100%" alt="Tachyon">
</p>
