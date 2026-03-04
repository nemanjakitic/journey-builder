import ClearIcon from "@mui/icons-material/Clear";
import { Button } from "@mui/material";
import { useBlueprints } from "../../hooks/useBlueprint";

export type PrefillFormFieldProps = {
  fieldName: string;
  selectedNodeId?: string;
  mappedValue?: string;
  setIsOpen: (fieldName: string) => void;
};

export const PrefillFormField = ({
  fieldName,
  selectedNodeId,
  mappedValue,
  setIsOpen,
}: PrefillFormFieldProps) => {
  const { clearMapping } = useBlueprints();

  return (
    <>
      <Button
        onClick={() => setIsOpen(fieldName)}
        variant="outlined"
        endIcon={
          mappedValue && (
            <ClearIcon
              onClick={(e) => {
                e.stopPropagation();
                clearMapping(fieldName, selectedNodeId);
              }}
              sx={{ cursor: "pointer" }}
            />
          )
        }
        sx={{
          textTransform: "none",
          justifyContent: "space-between",
          border: "1px dashed",
          borderColor: "grey.400",
          color: "grey.700",
          margin: "5px",
          backgroundColor: mappedValue ? "grey.200" : "transparent",
          "&:hover": {
            border: "1px dashed",
            borderColor: "grey.600",
            backgroundColor: "grey.100",
          },
        }}
      >
        {mappedValue ? mappedValue : fieldName}
      </Button>
    </>
  );
};
