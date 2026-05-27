import { ScrollView } from 'react-native';
import { useState } from 'react';
import { TextField } from '@/components/TextField';
import { Button } from '@/components/Button';
import BottomSheet from './BottomSheet';
import type { NewAgreement } from '../types';

type Props = {
  visible: boolean;
  onClose: () => void;
  onAdd: (agreement: NewAgreement) => void;
};

export default function AddAgreementModal({ visible, onClose, onAdd }: Props) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [body, setBody] = useState('');

  const isValid = title.trim() && description.trim() && body.trim();

  function handleAdd() {
    if (!isValid) return;
    onAdd({ title, description, body });
    resetForm();
    onClose();
  }

  function handleClose() {
    resetForm();
    onClose();
  }

  function resetForm() {
    setTitle('');
    setDescription('');
    setBody('');
  }

  return (
    <BottomSheet visible={visible} onClose={handleClose} title="Tilføj aftale">
      <ScrollView showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled">
        <TextField
          label="Titel"
          value={title}
          onChangeText={setTitle}
          autoCapitalize="sentences"
        />
        <TextField
          label="Kort beskrivelse"
          value={description}
          onChangeText={setDescription}
          autoCapitalize="sentences"
        />
        <TextField
          label="Indhold"
          value={body}
          onChangeText={setBody}
          autoCapitalize="sentences"
        />
      </ScrollView>

      <Button title="Tilføj aftale" onPress={handleAdd} disabled={!isValid} />
    </BottomSheet>
  );
}
