import { Modal } from "@mui/material";
import { PrefillForm } from "../PrefillForm/PrefillForm";

type PrefillModalProps = {
  selectedNodeId?: string;
  selectedNodeName?: string;
  onClose?: () => void;
};

export const PrefillModal = ({
  selectedNodeId,
  selectedNodeName,
  onClose,
}: PrefillModalProps) => {
  return (
    <Modal open={!!selectedNodeId} onClose={onClose}>
      <PrefillForm
        selectedNodeId={selectedNodeId}
        selectedNodeName={selectedNodeName}
      />
    </Modal>
  );
};
