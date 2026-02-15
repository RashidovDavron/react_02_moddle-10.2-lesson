// FormPage.js
import React, { useState } from "react";
import {
    Box,
    TextField,
    Radio,
    RadioGroup,
    FormControlLabel,
    FormLabel,
    FormControl,
    Select,
    MenuItem,
    InputLabel,
    Checkbox,
    FormGroup,
    Slider,
    Button,
    Typography
} from "@mui/material";

export default function FormPage() {
    const [text, setText] = useState("");
    const [radio, setRadio] = useState("");
    const [dropdown, setDropdown] = useState("");
    const [date, setDate] = useState("");
    const [checkboxes, setCheckboxes] = useState({
        option1: false,
        option2: false
    });
    const [slider, setSlider] = useState(0);
    const [errors, setErrors] = useState({});

    const validate = () => {
        const newErrors = {};
        if (!text.trim()) newErrors.text = "Text is required";
        if (!radio) newErrors.radio = "Radio option is required";
        if (!dropdown) newErrors.dropdown = "Dropdown selection is required";
        if (!date) newErrors.date = "Date is required";
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!validate()) return;
        console.log({ text, radio, dropdown, date, checkboxes, slider });
    };

    const handleReset = () => {
        setText("");
        setRadio("");
        setDropdown("");
        setDate("");
        setCheckboxes({ option1: false, option2: false });
        setSlider(0);
        setErrors({});
    };

    return (
        <Box
            component="form"
            onSubmit={handleSubmit}
            sx={{ maxWidth: 400, mx: "auto", p: 2, border: "1px solid #ddd", borderRadius: 2 }}
            noValidate
        >
            <Typography variant="h6" gutterBottom>
                Form Demo
            </Typography>

            <TextField
                label="Text Input"
                value={text}
                onChange={(e) => setText(e.target.value)}
                fullWidth
                margin="normal"
                required
                error={Boolean(errors.text)}
                helperText={errors.text}
            />

            <FormControl component="fieldset" margin="normal" required error={Boolean(errors.radio)}>
                <FormLabel component="legend">Radio Input</FormLabel>
                <RadioGroup value={radio} onChange={(e) => setRadio(e.target.value)} row>
                    <FormControlLabel value="option1" control={<Radio />} label="Radio Option 1" />
                    <FormControlLabel value="option2" control={<Radio />} label="Radio Option 2" />
                </RadioGroup>
                {errors.radio && <Typography variant="caption" color="error">{errors.radio}</Typography>}
            </FormControl>

            <FormControl fullWidth margin="normal" required error={Boolean(errors.dropdown)}>
                <InputLabel id="dropdown-label">Dropdown Input</InputLabel>
                <Select
                    labelId="dropdown-label"
                    value={dropdown}
                    label="Dropdown Input"
                    onChange={(e) => setDropdown(e.target.value)}
                >
                    <MenuItem value=""><em>None</em></MenuItem>
                    <MenuItem value="item1">Item 1</MenuItem>
                    <MenuItem value="item2">Item 2</MenuItem>
                </Select>
                {errors.dropdown && <Typography variant="caption" color="error">{errors.dropdown}</Typography>}
            </FormControl>

            <TextField
                label="Date Input"
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                fullWidth
                margin="normal"
                required
                error={Boolean(errors.date)}
                helperText={errors.date}
                InputLabelProps={{ shrink: true }}
            />

            <FormControl component="fieldset" margin="normal">
                <FormLabel component="legend">Checkbox Input</FormLabel>
                <FormGroup row>
                    <FormControlLabel
                        control={<Checkbox checked={checkboxes.option1} onChange={(e) => setCheckboxes({ ...checkboxes, option1: e.target.checked })} />}
                        label="Checkbox Option 1"
                    />
                    <FormControlLabel
                        control={<Checkbox checked={checkboxes.option2} onChange={(e) => setCheckboxes({ ...checkboxes, option2: e.target.checked })} />}
                        label="Checkbox Option 2"
                    />
                </FormGroup>
            </FormControl>

            <Box sx={{ mt: 3, mb: 2 }}>
                <FormLabel component="legend">Slider Input</FormLabel>
                <Slider value={slider} onChange={(_, val) => setSlider(val)} min={0} max={100} aria-labelledby="slider-input" />
                <Typography variant="body2">Value: {slider}</Typography>
            </Box>

            <Button type="submit" variant="contained" fullWidth sx={{ mb: 1 }}>
                SUBMIT
            </Button>
            <Button type="button" variant="outlined" fullWidth onClick={handleReset}>
                RESET
            </Button>
        </Box>
    );
}
