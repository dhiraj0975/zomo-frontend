// Common Components
import Input from '@/components/Input';

const FormsDataTeam = ({ formik }: any) => {
  return (
    <Input
      formik={formik}
      type='text'
      name='notesForFormsDataTeam'
      label='Notes For Forms/Data Team'
      marginBottom={15}
    />
  );
};

export default FormsDataTeam;
