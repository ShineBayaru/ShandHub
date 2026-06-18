-- Create an RPC function to increment likes count safely
CREATE OR REPLACE FUNCTION increment_like(biz_id UUID)
RETURNS void
SECURITY DEFINER
AS $$
BEGIN
  UPDATE businesses
  SET likes_count = likes_count + 1
  WHERE id = biz_id;
END;
$$ LANGUAGE plpgsql;
