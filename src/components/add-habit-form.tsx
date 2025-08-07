import { Box, TextField, FormControl, InputLabel, Select, MenuItem, Button } from "@mui/material";
import { useState } from "react"
import useHabitStore from "../store/store";

const AddHabitForm = () => {
    const [name, setName] = useState("");
    const [frequency, setFrequency] = useState<'weekly' | 'monthly'>("weekly")
    const { habits, addHabit } = useHabitStore();
    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (frequency === 'weekly') {
            if (name.trim()) {
                addHabit(name, frequency, 7)
                setName("")
            }
        } else {
            if (name.trim()) {
                addHabit(name, frequency, 30)
                setName("")
            }
        }
    }
    console.log(habits)

    return <form onSubmit={handleSubmit}>
        <Box sx={{
            display: "flex",
            flexDirection: "column",
            gap: 2
        }}>

            <TextField
                label="Habit Name"
                value={name}
                placeholder="Entre Habit Name"
                fullWidth
                onChange={(e) => { return setName(e.target.value) }}
            />

            <FormControl fullWidth>

                <InputLabel id="demo-simple-select-label"> Frequency
                </InputLabel>

                <Select
                    labelId="demo-simple-select-label"
                    id="demo-simple-select"
                    value={frequency}
                    label="Frequency"
                    onChange={(e) => { setFrequency(e.target.value as 'weekly' | 'monthly') }}
                >
                    <MenuItem value={"weekly"}>Weekly</MenuItem>
                    <MenuItem value={"monthly"}>Monthly</MenuItem>

                </Select>

            </FormControl>

            <Button type="submit" variant="contained" color="primary"> Add Habit
            </Button>
        </Box>

    </form>
}

export default AddHabitForm