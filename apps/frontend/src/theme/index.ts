import type { Theme } from "@emotion/react";
import { shape } from "./shape";
import { spacing } from "./spacing";
import { typography } from "./typography";
import { createTheme } from "@mui/material/styles";
import { darkPallete, lightPallete } from "./pallete";


const baseTokens = {typography, shape, spacing};

export const lightTheme : Theme = createTheme({
    ...baseTokens,
    palette: lightPallete
})

export const darkTheme : Theme = createTheme({
    ...baseTokens,
    palette: darkPallete
})
