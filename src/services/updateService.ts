interface UpdateRequest {
  wsoid: string;
  pk: string;
  timestamp: string;
  requestDate: string;
}

export const scheduleUpdate = async (updateData: UpdateRequest): Promise<boolean> => {
  try {
    // Replace this URL with your Azure Function URL
    const functionUrl = 'https://your-function-app.azurewebsites.net/api/ScheduleUpdate';
    
    const response = await fetch(functionUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(updateData),
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const result = await response.json();
    return result.success === true;
  } catch (error) {
    console.error('Error scheduling update:', error);
    return false;
  }
}; 