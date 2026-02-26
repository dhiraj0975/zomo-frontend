// Function to check if leaderboard ask popup should be shown for a challenge
export const shouldShowLeaderboard = (
  challengeId: any,
  challenge: any,
  parsedData: any,
  viewChallenge?: boolean
) => {
  const isAsk = parsedData?.[challengeId] === 1;
  const type =
    challenge?.ch?.bio_challenge_type ||
    challenge?.challenge?.bio_challenge_type ||
    '';
  const isStepCh =
    (challenge?.ch?.challenge_type === 'A' ||
      challenge?.challenge?.challenge_type === 'A') &&
    type === '';

  if (viewChallenge) {
    return (
      type === 'Move_more' &&
      challenge?.sc?.leaderboard_setting === 1 &&
      challenge?.in_ranking === 2
    );
  }
  return (
    isAsk &&
    ((type === 'Move_more' && challenge?.leaderboard_setting === 1) ||
      (challenge?.is_leaderboard_ask !== 0 &&
        (type === 'Mile_layout' || isStepCh)))
  );
};

export const updateLeaderboardFlag = (selectedChallenge: any) => {
  if (!selectedChallenge?.id) return;

  const leaderboardData = JSON.parse(
    localStorage.getItem('is_leaderboard_Data') || '{}'
  );

  const isMoveMore = selectedChallenge?.ch?.bio_challenge_type === 'Move_more';
  const isLeaderboard = isMoveMore
    ? selectedChallenge?.leaderboard_setting === 1
    : selectedChallenge?.is_leaderboard_ask === 1;

  leaderboardData[selectedChallenge?.id] = isLeaderboard ? 1 : 0;

  localStorage.setItem('is_leaderboard_Data', JSON.stringify(leaderboardData));
};
