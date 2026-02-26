import ModalStyled from '@/components/Modal';
import Stack from '@mui/material/Stack';
import { useEffect, useState } from 'react';
import Button from '@/components/Button';
import { BUTTON_TYPE, NULL, UNDEFINED } from '@common/constants/defaults';
import { useFormik } from 'formik';
import { useErrorToast, useServerToast } from '@/utils/serverError';
import SelectBox from '@/components/SelectBox';
import _map from 'lodash/map';
import _flatten from 'lodash/flatten';
import _filter from 'lodash/filter';
import _isEmpty from 'lodash/isEmpty';
import _size from 'lodash/size';
import _find from 'lodash/find';
import useAuth from '@/contexts/useAuth';
import RadioButton from '@/components/RadioButton';
import { mergeTeamsQuery } from '@/redux/actions/oragnizationActions/Challenges';
import { useApiQueries } from '@/api';

interface CopyGlobalCardModalProps {
  open: boolean;
  close: () => void;
  scheduleId: any;
  selectedTeams: any;
  refreshData: () => void;
}

const MergeTeamModal = ({
  open,
  close,
  scheduleId,
  selectedTeams,
  refreshData,
}: CopyGlobalCardModalProps) => {
  const { addUpdateQuery } = useApiQueries();
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);
  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');
  const [mergeRadioBtn, setMergeRadioBtn] = useState<any>([]);
  const [selectedTeamRadio, setSelectedTeamRadio] = useState<any>();

  const [membersList, setMembersList] = useState<any>([]);
  const [captainList, setCaptainList] = useState<any>([]);
  const [showCancelRegistField, setShowCancelRegistField] =
    useState<boolean>(false);
  const [showUpdateTeamSizeField, setShowUpdateTeamSizeField] =
    useState<boolean>(false);

  const updateTeamSizeRadioBtn = [
    { name: 'Yes', value: 'Yes' },
    { name: 'No', value: 'No' },
  ];

  useEffect(() => {
    if (!_isEmpty(selectedTeams)) {
      // for showing merge team radio button
      const mergeTeams = _map(selectedTeams, (team) => ({
        ...team,
        value: team.id,
        name: team.tname,
      }));

      setSelectedTeamRadio(mergeTeams[0]);
      setMergeRadioBtn(mergeTeams);

      // for showing members list
      const members = _flatten(
        _map(selectedTeams, (team) =>
          _map(team.teamMember, (member) => ({
            ...member,
            teamName: team.tname,
          }))
        )
      );
      setMembersList(members);
    }
  }, [selectedTeams]);

  useEffect(() => {
    if (!_isEmpty(membersList)) {
      const teamMembers = _size(
        _filter(
          membersList,
          (member) => member?.scheduleJoin !== NULL || member?.scheduleJoin?.id
        )
      );
      const cancelRegistration = _size(membersList) - teamMembers;

      setShowCancelRegistField(cancelRegistration > 0 ? true : false);

      // for showing update team size field

      setShowUpdateTeamSizeField(
        selectedTeamRadio.team_size < _size(membersList) ? true : false
      );

      // for showing captain list
      const captain = _filter(membersList, (member) => member?.iscaptain === 1);
      if (_size(captain) > 0) {
        setCaptainList(
          _map(captain, (captain) => ({
            ...captain,
            name: `${captain?.user?.full_name} (${captain?.teamName})`,
          }))
        );
      }
    }
  }, [membersList, selectedTeamRadio]);

  const formik = useFormik({
    initialValues: {
      teams: NULL,
      cancelusers: updateTeamSizeRadioBtn[0]?.value,
      updateteamsize: updateTeamSizeRadioBtn[0]?.value,
      selected_Captain: NULL,
    },
    onSubmit: (values) => {
      handleSubmit(values);
    },
  });

  useEffect(() => {
    if (!_isEmpty(mergeRadioBtn)) {
      formik.setFieldValue('teams', mergeRadioBtn[0]?.value);
    }
  }, [mergeRadioBtn]);

  const handleSubmit = async (values: any) => {
    setLoading(true);
    const otherSelectedTeams = _filter(
      mergeRadioBtn,
      (team) => team.value != values.teams
    );

    const payload = {
      team_id: values?.teams,
      selected_teams: _map(otherSelectedTeams, 'value'),
      schedule_id: scheduleId,
      captain_id: values?.selected_Captain?.id
        ? values?.selected_Captain?.id
        : UNDEFINED,
      cancel_user_ans: showCancelRegistField ? values?.cancelusers : UNDEFINED,
      up_team_size: showUpdateTeamSizeField
        ? values?.updateteamsize
        : UNDEFINED,
    };
    const res = await mergeTeamsQuery(addUpdateQuery, payload);
    if (res?.success === 1) {
      successToast(res.message);
      refreshData();
      close();
    } else {
      serverErrorToast(res);
    }
    setLoading(false);
  };

  return (
    <ModalStyled
      open={open}
      width={800}
      onClose={close}
      title={'Which Team Will Remain After The Merge?'}
    >
      <Stack component={'form'} gap={'16px'} onSubmit={formik.handleSubmit}>
        <RadioButton
          formik={formik}
          list={mergeRadioBtn}
          name='teams'
          label={'Team Name'}
          onChange={(value: any) => {
            const selected = _find(selectedTeams, (team) => team.id == value);
            setSelectedTeamRadio(selected);
          }}
          required
          size={'small'}
          fontWeight={500}
        />
        {showCancelRegistField && (
          <RadioButton
            formik={formik}
            list={updateTeamSizeRadioBtn}
            name='cancelusers'
            label={'Do you want to merge cancel users?'}
            required
            size={'small'}
          />
        )}
        {showUpdateTeamSizeField && (
          <RadioButton
            formik={formik}
            list={updateTeamSizeRadioBtn}
            name='updateteamsize'
            label={'Do you want to maximum team size exceed?'}
            required
            size={'small'}
            fontWeight={500}
          />
        )}
        {!_isEmpty(captainList) && (
          <SelectBox
            list={captainList}
            formik={formik}
            name={`selected_Captain`}
            label='Select a Captain'
            optionKey='name'
            mb={'0'}
          />
        )}
        <Stack direction={'row'} mt={'8px'} gap={'14px'} flexWrap={'wrap'}>
          <Button
            type={BUTTON_TYPE.SUBMIT}
            loading={loading}
            formik={formik}
            effect='progress'
            text={'Save'}
          />
          <Button className='outline-primary' text='Cancel' onClick={close} />
        </Stack>
      </Stack>
    </ModalStyled>
  );
};

export default MergeTeamModal;
