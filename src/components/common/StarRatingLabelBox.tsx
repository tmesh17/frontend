import { Box, Typography } from "@mui/material";
import { visuallyHidden } from "@mui/utils";
import StarRateRoundedIcon from "@mui/icons-material/StarRateRounded";

interface StarRatingLabelBoxProps {
  rating: number;
  label: string;
}

/**
 * Get color for each rating type
 * Accessibility: Green, Safety: Red, Inclusivity: Purple
 */
const getRatingColor = (label: string): string => {
  const colorMap: Record<string, string> = {
    Accessibility: "#2E7D32",
    Safety: "#C62828",
    Inclusivity: "#9C27B0",
  };
  return colorMap[label] || "#1976D2"; // Default to blue if label doesn't match
};

/**
 * One overall rating, e.g. "★ 3.67 / Accessibility".
 *
 * Accessibility: screen readers hear ONE short phrase, e.g.
 * "4.33 out of 5 stars for Accessibility". No list or group around it, so it reads
 * cleanly anywhere it's used (college page, compare table cells).
 * The visible parts (star, number, label) are hidden from screen readers so
 * nothing is read twice.
 */
export const StarRatingLabelBox = ({
  rating,
  label,
}: StarRatingLabelBoxProps) => {
  const ratingColor = getRatingColor(label);

  return (
    <Box>
      {/* Read by screen readers only */}
      <Box component="span" sx={visuallyHidden}>
        {`${rating} out of 5 stars for ${label}`}
      </Box>

      {/* Visual only */}
      <Box
        aria-hidden="true"
        sx={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
        }}
      >
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <StarRateRoundedIcon sx={{ color: ratingColor }} />
          <Typography
            component="span"
            sx={{
              fontSize: "1.25rem",
              fontWeight: 800,
              lineHeight: 1,
              color: ratingColor,
            }}
          >
            {rating}
          </Typography>
        </Box>
        <Typography
          component="span"
          variant="caption"
          sx={{ color: "text.secondary" }}
        >
          {label}
        </Typography>
      </Box>
    </Box>
  );
};

export default StarRatingLabelBox;
