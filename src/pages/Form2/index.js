import React from "react";
import { useForm, Controller } from "react-hook-form";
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

export default function Form2() {
    const {
        handleSubmit,
        control,
        register,
        reset,
        formState: { errors }
    } = useForm({
        defaultValues: {
            text: "",
            radio: "",
            dropdown: "",
            date: "",
            checkboxOption1: false,
            checkboxOption2: false,
            slider: 0
        }
    });

    const onSubmit = (data) => {
        console.log(data);
    };

    return (
        <Box
            component="form"
            onSubmit={handleSubmit(onSubmit)}
            sx={{ maxWidth: 400, mx: "auto", p: 2, border: "1px solid #ddd", borderRadius: 2 }}
            noValidate
        >
            <Typography variant="h6" gutterBottom>
                Form Demo with React Hook Form
            </Typography>

            {/* Text Input */}
            <TextField
                label="Text Input"
                fullWidth
                margin="normal"
                error={!!errors.text}
                helperText={
                    errors.text
                        ? errors.text.type === "minLength"
                            ? "Minimum length is 5"
                            : errors.text.type === "maxLength"
                                ? "Maximum length is 20"
                                : "Text is required"
                        : ""
                }
                {...register("text", {
                    required: true,
                    minLength: 5,
                    maxLength: 20
                })}
            />

            {/* Radio Input */}
            <FormControl
                component="fieldset"
                margin="normal"
                error={!!errors.radio}
                required
            >
                <FormLabel component="legend">Radio Input</FormLabel>
                <Controller
                    name="radio"
                    control={control}
                    rules={{ required: true }}
                    render={({ field }) => (
                        <RadioGroup row {...field}>
                            <FormControlLabel value="option1" control={<Radio />} label="Radio Option 1" />
                            <FormControlLabel value="option2" control={<Radio />} label="Radio Option 2" />
                        </RadioGroup>
                    )}
                />
                {errors.radio && (
                    <Typography variant="caption" color="error">
                        Radio option is required
                    </Typography>
                )}
            </FormControl>

            {/* Dropdown Input */}
            <FormControl
                fullWidth
                margin="normal"
                required
                error={!!errors.dropdown}
            >
                <InputLabel id="dropdown-label">Dropdown Input</InputLabel>
                <Controller
                    name="dropdown"
                    control={control}
                    rules={{ required: true }}
                    render={({ field }) => (
                        <Select labelId="dropdown-label" label="Dropdown Input" {...field}>
                            <MenuItem value="">
                                <em>None</em>
                            </MenuItem>
                            <MenuItem value="item1">Item 1</MenuItem>
                            <MenuItem value="item2">Item 2</MenuItem>
                        </Select>
                    )}
                />
                {errors.dropdown && (
                    <Typography variant="caption" color="error">
                        Dropdown selection is required
                    </Typography>
                )}
            </FormControl>

            {/* Date Input */}
            <TextField
                label="Date Input"
                type="date"
                fullWidth
                margin="normal"
                error={!!errors.date}
                helperText={errors.date ? "Date is required" : ""}
                InputLabelProps={{ shrink: true }}
                {...register("date", { required: true })}
            />

            {/* Checkbox Input */}
            <FormControl component="fieldset" margin="normal">
                <FormLabel component="legend">Checkbox Input</FormLabel>
                <FormGroup row>
                    <FormControlLabel
                        control={
                            <Controller
                                name="checkboxOption1"
                                control={control}
                                render={({ field }) => (
                                    <Checkbox {...field} checked={field.value} />
                                )}
                            />
                        }
                        label="Checkbox Option 1"
                    />
                    <FormControlLabel
                        control={
                            <Controller
                                name="checkboxOption2"
                                control={control}
                                render={({ field }) => (
                                    <Checkbox {...field} checked={field.value} />
                                )}
                            />
                        }
                        label="Checkbox Option 2"
                    />
                </FormGroup>
            </FormControl>

            {/* Slider Input */}
            <Box sx={{ mt: 3, mb: 2 }}>
                <FormLabel component="legend">Slider Input</FormLabel>
                <Controller
                    name="slider"
                    control={control}
                    render={({ field }) => (
                        <Slider
                            {...field}
                            value={field.value}
                            onChange={(_, val) => field.onChange(val)}
                            min={0}
                            max={100}
                            aria-labelledby="slider-input"
                        />
                    )}
                />
                <Typography variant="body2">
                    Value: {control._formValues?.slider ?? 0}
                </Typography>
            </Box>

            {/* Buttons */}
            <Button type="submit" variant="contained" fullWidth sx={{ mb: 1 }}>
                SUBMIT
            </Button>
            <Button
                type="button"
                variant="outlined"
                fullWidth
                onClick={() => reset()}
            >
                RESET
            </Button>
        </Box>
    );
}
