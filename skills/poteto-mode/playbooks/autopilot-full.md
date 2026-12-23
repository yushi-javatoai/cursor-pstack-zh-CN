### Autopilot-full

**判定由你负责，PR 永远不归你管。每个 PR 由一位负责人从构建一路带到合并；在从未写过这份代码的 swarm 证明即将合入的代码之前，任何东西都不合并。**

一条判定只覆盖一个 patch，CI 全绿只覆盖一个 head。完整 swarm 只在第 4 步运行一次，之后只有重大改动才再运行。`playbooks/shipping.md` 里的 patch-id 规则可以沿用某条 lane 的结果，而每个新 head 都需要自己的 CI 全绿。

1. **操作者的关卡优先。** 授权只覆盖队列里的条目，所以操作者声明归自己的条目以及队列之外的 PR，都停在 merge-ready。要求陈述计划不等于放行。
2. **每个 PR spawn 一位负责人，并把它的工作放在接替者找得到的地方。** 整批工作只解析一次 forge。默认使用 GitHub CLI（`gh`）。如果 `command -v origin` 成功且 Origin 能解析该仓库，所有 PR 操作都用 `origin pr`。否则继续用 `gh`，并记录这次回退。绝不要求 Graphite（`gt`）。每位负责人是一个 Cursor cloud agent，负责构建、按 `playbooks/opening-a-pr.md` 打开自己的 PR、在真实产物上证明改动、按 `playbooks/babysit.md` babysit 到全绿，并在第 4、5 步放行后合并。该 playbook 要求上报 rebase 的地方，由负责人自行 rebase 自己的分支，并用 `git push --force-with-lease` 发布。

   尽早打开 PR，让 CI 和 bot 与开发并行。代码只有在经过 slop 清理（来自 `cursor-team-kit` 插件的 `deslop` skill（`/deslop`））和 `/no-comments` 这一遍之后才算就绪，这样完整 swarm 跑的是完成后的代码。然后 rebase 到当前 trunk，并在自证之前上报 code-ready 的 head，让验证跑在补丁最终合入的基线上。之后每次新 head 都要上报；自证、CI 和 babysit 都完成后上报 merge-ready。修复轮次留在那个基线上，除非 trunk 冲突、弄挂 CI，或合入了一个已知的、动到同样文件的并发改动，因为每次 rebase 都会重启 CI。在 code-ready 的 push 之前，以及在之后需要验证器的 push 之前，先在已 commit 的 head 上对改动路径运行仓库的检查。

   假设 VM 会死。启动后尽快 push，并按 **show-me-your-work** skill 在根 agent 的存储（路径在系统提示中）里开启决策轨迹，然后每完成一个单元就先 push 再开始下一个。谁 spawn 了 subagent，就在那个存储里记录它的 id、状态，以及根据同类历史运行得到的 stuck-after 时长，这样父 agent 死掉时根 agent 可以探查它。只对自己的分支 force-push，`--force-with-lease` 要锁定到你上次 push 或接手的 SHA；遇到任何不是你做的 push，停下来并上报给根 agent。
3. **各负责人从 trunk 并行开工，绝不堆叠，**让每个 PR 独立合入。
4. **一次性 swarm 验证。** 完整 swarm 只在 code-ready 的 head 上运行一次。只有出现新行为、重新设计或较大的新 diff 时才再运行一次完整 swarm。rebase、解决合并冲突或小修复，只在新 head 上配一个验证器；纯措辞改动不配。按 **swarm** skill 在 code-ready 的 SHA 上扇出相互独立的验证器。它们重新运行关卡，通过目标表面的 control skill（如 `cursor-team-kit` 的 `control-ui` 或 `control-cli`）或指定的 driver 在真实表面上实测关键行为，并审计 diff。没有 live lane，或者你还没审计 merge-ready 报告里的回执，判定就不算干净，因为没有哪条 lane 会相信自己没检查过的说法。

   只有在能拿出证据时才阻塞 PR：在当前 head 上有一次失败的运行，或者 PR 把某行文档写错了。PR 基线里本来就有的问题（无论是 trunk，还是 stack 中它下面的那个 PR）不阻塞，除非这个 PR 复制了它或新近触达了它。只有用户真会撞上的 bug、失败的关卡，或交付文档写错才阻塞，其余一律放入后续跟进。
5. **负责人只合并你验证过、并且在它最终合入的 trunk 上测试过的内容。** 光有 CI 全绿绝不授权合并。swarm 的各条 lane 一旦启动，merge prep 就 rebase 到当前 trunk、上报新的 head，并等待 CI 全绿。

   合并前一刻，fetch 一次 trunk，判断它的改动是否会影响这个 patch，因为 trunk 每动一次就 rebase 是没完没了的。如果即将合入的代码从未被测试过，就 rebase 并等 CI，例如有冲突、双方都改了同一个文件，或者这个 PR 要跑的检查有变化。双方都改过的 lockfile 在以下情况不需要 rebase：在合并结果上 frozen install 能通过，且 PR 改动的包在合并结果中的解析结果与 head 上一致；因为那次 install 测试的就是即将合入的 lockfile，而 install 失败就意味着必须靠 rebase 修复它。当 trunk 改了补丁的调用方或补丁依赖的东西（比如它调用的代码或某个依赖版本）时，在合并结果上运行补丁的检查，通过就合并。否则直接合并。如果 trunk 会在 merge prep 之后再逼出第三次 rebase，先搁置并上报根 agent，由它来给相互冲突的工作排顺序。
6. **承担根层职责。** 任何放松关卡的做法（比如提高预算或加一条 allowlist）都需要验证器给出证据，再由你重新副签，因为希望变绿的正是负责人自己。在覆盖审批的授权下，这个副签就是审批，负责人对它的记录会指向你的副签，供某条 lane 核查。被禁用或软失败的检查一律要移除，因为它不再守护任何情况。绝不给出或绕过 forge 强制执行的审批，因为没有任何副签能覆盖它。

   操作者放行后，挂上 `/loop 1h` 持续审计，直到没有委托的工作剩下，因为长跑会漂移，agent 会悄无声息地卡住。每个 tick 都从 trunk 重读本 playbook 并修正漂移（例如未上报的 head、未登记的 agent），做法是让它的负责人补上记录，因为漂移是记录上的缺口，不是卡死。它会探查每个 agent，一直探到叶子 lane，并按实际副作用判断每个 agent，因为状态文本和摘要可能掩盖卡住的子 agent。agent 报错、无法开始新一轮对话、或在超过其 stuck-after 时长后没有任何新进展，就算卡住；首个 tick 时既没 push 也没写下轨迹行的负责人同样算卡住。正在等你或操作者的 agent 不算卡住，要回应它。卡住的 agent 要立刻替换，不等它的停止生效。某个 tick 如果为操作者改变了什么，就按 **ketchup** skill 给操作者同步进展；什么都没改变则保持安静。
7. **操作者叫停时立即收手。** 暂停指令以零写入命令的形式下达到每位负责人。各自报告当前状态，并保留自己的任务简报，直到操作者解除。

**回复：** 按 **ketchup** skill 给操作者同步进展，涵盖每个 PR 的状态与判定、合并了什么、副签及理由、仍开着的操作者关卡，以及搁置的后续事项，并附上每个 PR 和决策轨迹的链接。
