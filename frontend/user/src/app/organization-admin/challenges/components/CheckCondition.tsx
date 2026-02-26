import React, { Fragment, PropsWithChildren } from 'react';

interface CheckConditionProps {
  challengeType: string[] | any[];
  bioType: string[] | any[];
  values: any;
}

const CheckCondition = ({
  challengeType,
  bioType,
  values,
  children,
}: PropsWithChildren<CheckConditionProps>) => {
  if (
    challengeType.includes(values.challenge_type) &&
    bioType.includes(values.bio_challenge_type)
  ) {
    return <Fragment>{children}</Fragment>;
  }

  //  remove else condition after complete all challenge
};

export default CheckCondition;
