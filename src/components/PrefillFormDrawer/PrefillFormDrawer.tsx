import ExpandLess from "@mui/icons-material/ExpandLess";
import ExpandMore from "@mui/icons-material/ExpandMore";
import { Collapse, Drawer, TextField } from "@mui/material";
import Box from "@mui/material/Box";
import List from "@mui/material/List";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemText from "@mui/material/ListItemText";
import { useMemo, useState } from "react";
import { useBlueprints } from "../../hooks/useBlueprint";
import { useBlueprintTraverser } from "../../hooks/useBlueprintTraverser";

export type PrefilFormDrawerProps = {
  open: boolean;
  setOpen: (open: boolean) => void;
  selectedNodeId?: string;
  fieldName: string;
};

export const PrefillFormDrawer = ({
  open,
  setOpen,
  selectedNodeId,
  fieldName,
}: PrefilFormDrawerProps) => {
  const { blueprint, setFieldMapping } = useBlueprints();
  const [searchTerm, setSearchTerm] = useState("");
  const [openGroups, setOpenGroups] = useState<Record<string, boolean>>({});
  const { getAllDataSources } = useBlueprintTraverser();
  const allData = getAllDataSources(selectedNodeId);

  const dataSourceGroups = useMemo(() => {
    const allNodes = [
      ...allData.global,
      ...allData.direct,
      ...allData.transitive,
    ];

    const dataSourceGroup: Array<{
      id: string;
      name: string;
      properties: string[];
    }> = [];

    allNodes.forEach((node) => {
      const form = blueprint?.forms.find(
        (f) => f.id === node.data.component_id,
      );

      if (form?.field_schema?.properties) {
        dataSourceGroup.push({
          id: node.id,
          name: node.data.name,
          properties: Object.keys(form.field_schema.properties),
        });
      }
    });

    if (searchTerm) {
      return dataSourceGroup.filter((group) =>
        group.name.toLowerCase().includes(searchTerm.toLowerCase()),
      );
    }

    return dataSourceGroup;
  }, [allData, blueprint, searchTerm]);

  const handleClick = (id: string) => {
    setOpenGroups((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const DrawerList = (
    <Box sx={{ width: 300, zIndex: 5 }}>
      <TextField
        placeholder={"Search"}
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        sx={{ m: 2 }}
      />
      <List>
        {dataSourceGroups.map((dataSource, index) => (
          <div key={index}>
            <ListItemButton onClick={() => handleClick(dataSource.id)}>
              {openGroups[dataSource.id] ? <ExpandLess /> : <ExpandMore />}
              <ListItemText primary={dataSource.name} />
            </ListItemButton>
            <Collapse in={!!openGroups[dataSource.id]} unmountOnExit>
              <List component="div" disablePadding>
                {dataSource.properties.map((property, index) => (
                  <ListItemButton
                    key={index}
                    sx={{ pl: 4 }}
                    onClick={() => {
                      setFieldMapping(
                        fieldName,
                        `${dataSource.name}.${property}`,
                        selectedNodeId,
                      );
                      setOpen(false);
                    }}
                  >
                    <ListItemText primary={property} />
                  </ListItemButton>
                ))}
              </List>
            </Collapse>
          </div>
        ))}
      </List>
    </Box>
  );

  return (
    <Drawer sx={{ zIndex: 1400 }} open={open} onClose={() => setOpen(false)}>
      {DrawerList}
    </Drawer>
  );
};
