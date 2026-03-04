import { Box, Stack, Typography } from "@mui/material";
import { useState } from "react";
import { useBlueprints } from "../../hooks/useBlueprint";
import { useBlueprintTraverser } from "../../hooks/useBlueprintTraverser";
import { PrefillFormDrawer } from "../PrefillFormDrawer/PrefillFormDrawer";
import { PrefillFormField } from "../PrefillFormField/PrefillFormField";

type PrefillForm = {
  selectedNodeId?: string;
  selectedNodeName?: string;
};

export const PrefillForm = ({
  selectedNodeId,
  selectedNodeName,
}: PrefillForm) => {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedFieldName, setSelectedFieldName] = useState("");
  const { getFieldsForForm } = useBlueprintTraverser();
  const fields = getFieldsForForm(selectedNodeId);
  const { fieldMappings } = useBlueprints();

  const fieldMapping = fieldMappings[selectedNodeId ?? ""] ?? {};

  const handleOpenDrawer = (fieldName: string) => {
    setIsOpen(true);
    setSelectedFieldName(fieldName);
  };

  return (
    <Box
      sx={{
        position: "absolute" as const,
        top: "50%",
        left: "50%",
        transform: "translate(-50%, -50%)",
        width: 500,
        bgcolor: "background.paper",
        borderRadius: 2,
        boxShadow: 24,
        p: 4,
      }}
    >
      <Typography variant="h5" mb={2}>
        Prefill: {selectedNodeName}
      </Typography>

      <Stack direction="column">
        {fields?.map((field, index) => (
          <PrefillFormField
            key={index}
            fieldName={field}
            selectedNodeId={selectedNodeId}
            mappedValue={fieldMapping[field]}
            setIsOpen={handleOpenDrawer}
          />
        ))}
      </Stack>

      <PrefillFormDrawer
        open={isOpen}
        setOpen={setIsOpen}
        fieldName={selectedFieldName}
        selectedNodeId={selectedNodeId}
      />
    </Box>
  );
};
