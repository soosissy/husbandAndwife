# Current Issues

This is the active investigation log for gameplay issues found after the app import.

## Host takeover category — fixed in current work

**Observed behavior:** The Host takeover event could activate Host-control behavior without adding a visible `Host Takeover` category to the session. The UI therefore continued to show only the four original categories, making it look as if normal category tasks had resumed.

**Root cause:** The takeover trigger stored `hostTakeoverCategory`, but the acceptance action only set `hostControlMode: true`. It did not append `Host Takeover` to `selectedCategories`, initialize its point bucket, or remove it from disabled categories.

**Expected behavior:** Accepting the takeover adds `Host Takeover` as a fifth active category, and subsequent draw controls use the dedicated Host takeover item pool.

**Resolution:** The acceptance update now adds the category, initializes its state, and keeps the dedicated Host-control draw path active.

## 60-point bargain and post-victory reward — fixed in current work

**Behavior:** The bargain fires when total scored category points reach 60, unless it has already been triggered or is already pending. The player privately chooses one of three presented rewards. The server stores `bargainChoice`, the corresponding modifier flags, and `finaleReward`.

**Root cause of the missing end screen:** `BargainRewardPhase` already existed, but the top-level victory renderer went directly to `VictoryPhase`, so the reward component was not part of the normal end-of-game path.

**Resolution:** The final victory screen now offers a private reward reveal after the celebration. The existing reward content is shown only after the game is complete, with a return action back to the final results. The trigger ordering also guarantees that a point jump crossing both thresholds presents the 60-point bargain before the 100-point Host takeover.
