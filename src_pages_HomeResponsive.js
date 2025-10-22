import { Grid, Paper, Box, Typography, Chip, Button } from '@mui/material';

export default function HomeResponsive({ meetings }) {
  return (
    <Grid container spacing={2} sx={{ p: { xs: 1, md: 4 } }}>
      {meetings.map(meeting => (
        <Grid item xs={12} md={6} key={meeting.id}>
          <Paper sx={{ p: 2 }}>
            <Box>
              <Typography variant="h6">{meeting.title}</Typography>
              <Chip
                label={
                  meeting.status === 'upcoming'
                    ? 'Sắp diễn ra'
                    : meeting.status === 'ongoing'
                    ? 'Đang họp'
                    : 'Đã kết thúc'
                }
                color={
                  meeting.status === 'upcoming'
                    ? 'warning'
                    : meeting.status === 'ongoing'
                    ? 'success'
                    : 'default'
                }
                sx={{ mr: 1 }}
              />
              <Button
                variant="outlined"
                color="error"
                href={`/meeting/${meeting.id}`}
              >
                Xem chi tiết
              </Button>
            </Box>
            <Typography>Thời gian: {new Date(meeting.start_time).toLocaleString()}</Typography>
            <Typography>Địa điểm: {meeting.location}</Typography>
          </Paper>
        </Grid>
      ))}
    </Grid>
  );
}