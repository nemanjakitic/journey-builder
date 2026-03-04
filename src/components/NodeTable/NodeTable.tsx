import type { BlueprintNode } from "@/types/blueprintType";
import {
  Alert,
  Box,
  Button,
  Chip,
  CircularProgress,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
} from "@mui/material";
import { useState } from "react";
import { useBlueprints } from "../../hooks/useBlueprint";
import { PrefillModal } from "../PrefillModal/PrefillModal";

export const NodeTable = () => {
  const { blueprint, loading, error } = useBlueprints();
  const nodes = blueprint?.nodes || [];

  const [selectedNodeId, setSelectedNodeId] = useState<string | undefined>();
  const [selectedNodeName, setSelectedNodeName] = useState("");

  const handleSelectNode = (node: BlueprintNode) => {
    setSelectedNodeId(node.id);
    setSelectedNodeName(node.data.name);
  };

  const handleCloseModal = () => {
    setSelectedNodeId(undefined);
  };

  if (loading) {
    return <CircularProgress />;
  }

  if (error) {
    return <Alert severity="error">{error.message}</Alert>;
  }

  return (
    <>
      <Box
        sx={{
          padding: 10,
          display: "flex",
          justifyContent: "center",
        }}
      >
        <Paper
          elevation={1}
          sx={{
            borderRadius: 3,
            width: 800,
          }}
        >
          <TableContainer>
            <Table>
              <TableHead>
                <TableRow sx={{ bgcolor: "grey.50" }}>
                  {["Name", "ID", "Type", "Action"].map((column, index) => (
                    <TableCell
                      key={index}
                      sx={{
                        fontSize: 12,
                        fontWeight: 600,
                        color: "text.secondary",
                      }}
                    >
                      {column}
                    </TableCell>
                  ))}
                </TableRow>
              </TableHead>

              <TableBody>
                {nodes?.map((node) => (
                  <TableRow
                    onClick={() => handleSelectNode(node)}
                    key={node.id}
                    hover
                    sx={{
                      transition: "0.2s",
                      "&:hover": { bgcolor: "primary.50" },
                    }}
                  >
                    <TableCell>
                      <Typography
                        variant="body2"
                        fontWeight={600}
                        sx={{
                          transition: "0.2s",
                          "&:hover": { color: "primary.main" },
                        }}
                      >
                        {node.data?.name}
                      </Typography>
                    </TableCell>

                    <TableCell>
                      <Box
                        component="code"
                        sx={{
                          fontSize: 11,
                          px: 1.5,
                          py: 0.5,
                          bgcolor: "grey.100",
                          borderRadius: 1,
                          fontFamily: "monospace",
                          color: "text.secondary",
                        }}
                      >
                        {node.id}
                      </Box>
                    </TableCell>

                    <TableCell>
                      <Chip
                        label={node.type}
                        size="small"
                        sx={{
                          bgcolor: "primary.50",
                          color: "primary.main",
                          border: 1,
                          borderColor: "primary.100",
                          fontWeight: 500,
                        }}
                      />
                    </TableCell>

                    <TableCell>
                      <Button
                        variant="contained"
                        size="small"
                        sx={{
                          textTransform: "none",
                          borderRadius: 2,
                          px: 2,
                        }}
                      >
                        Prefill
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </Paper>
      </Box>

      <PrefillModal
        selectedNodeId={selectedNodeId}
        selectedNodeName={selectedNodeName}
        onClose={handleCloseModal}
      />
    </>
  );
};
