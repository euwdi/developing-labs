import { useState, useEffect } from "react";
import {
  Container,
  Typography,
  AppBar,
  Toolbar,
  Box,
  Button,
  Card,
  CardContent,
  Grid,
} from "@mui/material";
import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL;

interface User {
  id: number;
  email: string;
  name: string;
  createdAt: string;
}

function App() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchUsers = async () => {
    try {
      const response = await axios.get(`${API_URL}/users`);
      setUsers(response.data);
    } catch (error) {
      console.error("Error fetching users:", error);
    } finally {
      setLoading(false);
    }
  };

  const createTestUser = async () => {
    try {
      await axios.post(`${API_URL}/users`, {
        email: `user${Date.now()}@test.com`,
        name: `Test User ${users.length + 1}`,
      });
      fetchUsers(); // Обновляем список
    } catch (error) {
      console.error("Error creating user:", error);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  return (
    <div className="App">
      <AppBar position="static">
        <Toolbar>
          <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
            Лабораторная работа: Docker Compose
          </Typography>
          <Button color="inherit" onClick={createTestUser}>
            Создать тестового пользователя
          </Button>
        </Toolbar>
      </AppBar>

      <Container maxWidth="lg" sx={{ mt: 4 }}>
        <Typography variant="h4" gutterBottom>
          Научная панель управления
        </Typography>

        <Grid container spacing={3}>
          {/* @ts-expect-error che on*/}
          <Grid item xs={12} md={4}>
            <Card>
              <CardContent>
                <Typography variant="h5" gutterBottom>
                  Статистика
                </Typography>
                <Typography variant="body1">
                  Всего пользователей: {users.length}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
          {/* @ts-expect-error che on*/}
          <Grid item xs={12} md={8}>
            <Card>
              <CardContent>
                <Typography variant="h5" gutterBottom>
                  Пользователи системы
                </Typography>

                {loading ? (
                  <Typography>Загрузка...</Typography>
                ) : (
                  <Box>
                    {users &&
                      users.map((user) => (
                        <Card
                          key={user.id}
                          variant="outlined"
                          sx={{ mb: 1, p: 2 }}
                        >
                          <Typography variant="body1">
                            {user.name} ({user.email})
                          </Typography>
                          <Typography variant="caption" color="text.secondary">
                            Создан:{" "}
                            {new Date(user.createdAt).toLocaleDateString()}
                          </Typography>
                        </Card>
                      ))}

                    {users.length === 0 && (
                      <Typography color="text.secondary">
                        Нет пользователей. Нажмите кнопку создания.
                      </Typography>
                    )}
                  </Box>
                )}
              </CardContent>
            </Card>
          </Grid>
        </Grid>

        <Box sx={{ mt: 4, p: 2, bgcolor: "grey.100", borderRadius: 1 }}>
          <Typography variant="h6" gutterBottom>
            Информация о системе
          </Typography>
          <Typography variant="body2">
            • Frontend: React + TypeScript
            <br />
            • Backend: Nest.js + PostgreSQL
            <br />
            • Контейнеризация: Docker Compose
            <br />• Научный компонент: Jupyter Notebook
          </Typography>
        </Box>
      </Container>
    </div>
  );
}

export default App;
