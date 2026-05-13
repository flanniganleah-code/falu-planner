} catch (err) {
    console.error('Handler error:', err.message, err.stack);
    return res.status(500).json({ error: err.message });
  }console.log('Anthropic response status:', response.status, JSON.stringify(data).slice(0, 200));
