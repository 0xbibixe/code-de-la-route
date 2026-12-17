import { useState } from 'react';
import { useReducedMotion } from '../motion/hooks';
import { ChestArt } from '../components/path/ChestArt';
import { Icon } from '../components/Icon';
import { clampProgress, formatTimeLeft, questStatus, type QuestView } from '../lib/quests';

interface QuestsCardProps {
  quest: QuestView;
  claimed: boolean;
  onClaim: () => boolean;
}

/** One live quest: title, yellow progress bar, reward chest and a claim button once the target is reached. */
export function QuestsCard({ quest, claimed, onClaim }: QuestsCardProps) {
  const reduced = useReducedMotion();
  const [burst, setBurst] = useState(false);
  const status = questStatus(quest, claimed);
  const shown = clampProgress(quest.value, quest.target);
  const claim = () => {
    if (onClaim()) setBurst(true);
  };
  const chestClass = `quest__chest quest__chest--${status}${burst && !reduced ? ' chest--opening' : ''}`;
  return (
    <article className={`quest quest--${status}`} aria-labelledby={`quest-${quest.id}`} data-testid={`quest-${quest.id}`} data-status={status}>
      <div className="quest__main">
        <h3 id={`quest-${quest.id}`} className="quest__title">
          {quest.title}
        </h3>
        <div
          className="quest__bar"
          role="progressbar"
          aria-label={quest.title}
          aria-valuemin={0}
          aria-valuemax={quest.target}
          aria-valuenow={shown}
          aria-valuetext={`${shown} sur ${quest.target}`}
        >
          <span className="quest__fill" style={{ width: `${(100 * shown) / quest.target}%` }} />
        </div>
        <p className="quest__count" aria-hidden="true">
          {shown} / {quest.target}
        </p>
      </div>
      <span className={chestClass}>
        <ChestArt size={52} />
        {burst ? (
          <span className="chest__reward pa-anim-float-up" role="status">
            +{quest.rewardXp} XP
          </span>
        ) : null}
      </span>
      {status === 'ready' ? (
        <button type="button" className="btn btn--primary btn--block quest__claim" onClick={claim}>
          <Icon name="bolt" size={20} />
          <span>Réclamer +{quest.rewardXp} XP</span>
        </button>
      ) : null}
      {status === 'claimed' ? (
        <p className="quest__done">
          <Icon name="check" size={18} /> Récompense réclamée : +{quest.rewardXp} XP
        </p>
      ) : null}
    </article>
  );
}

export function QuestTimer({ ms }: { ms: number }) {
  return (
    <span className="quests__timer">
      <Icon name="clock" size={16} />
      <span className="visually-hidden">Temps restant : </span>
      {formatTimeLeft(ms)}
    </span>
  );
}
